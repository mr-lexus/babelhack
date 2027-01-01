mod audio;
mod config;
mod coordinator;
mod dg;
mod engines;
mod history;
mod i18n;
#[cfg(target_os = "macos")]
mod macos_tap;
mod metrics;
mod model_files;
mod platform;
mod providers;
mod recognition;
mod runtime;
mod secure;
mod transcript;
mod translate;
mod tray;

use runtime::{Runtime, View};
use serde::{Deserialize, Serialize};
use std::sync::{
    atomic::{AtomicBool, Ordering},
    Arc, Mutex,
};
use std::time::Duration;
use tauri::{AppHandle, Emitter, Manager, State};
use tokio::sync::{mpsc, watch};

pub struct AppState {
    labels: Mutex<Arc<i18n::Labels>>,
    session: tokio::sync::Mutex<Option<Session>>,
    starting: tokio::sync::Notify,
    current: Mutex<Option<Arc<Runtime>>>,
    closing: AtomicBool,
    close_to_tray: AtomicBool,
    minimize_to_tray: AtomicBool,
    tray_hidden: AtomicBool,
    shutdown_complete: AtomicBool,
}
struct Session {
    audio_tx: mpsc::Sender<Vec<u8>>,
    stop: watch::Sender<bool>,
    tasks: Vec<tokio::task::JoinHandle<()>>,
    audio_task: Option<tokio::task::JoinHandle<()>>,
    rt: Arc<Runtime>,
    demo: bool,
}
impl Drop for Session {
    fn drop(&mut self) {
        let _ = self.stop.send(true);
        for task in &self.tasks {
            task.abort();
        }
        if let Some(task) = &self.audio_task {
            task.abort();
        }
    }
}
impl AppState {
    fn labels(&self) -> Arc<i18n::Labels> {
        self.labels.lock().unwrap().clone()
    }

    fn set_language(&self, language: &str) {
        *self.labels.lock().unwrap() = Arc::new(i18n::Labels::load(language));
    }

    fn new() -> Self {
        Self {
            labels: Mutex::default(),
            session: tokio::sync::Mutex::new(None),
            starting: tokio::sync::Notify::new(),
            current: Mutex::new(None),
            closing: AtomicBool::new(false),
            close_to_tray: AtomicBool::new(true),
            minimize_to_tray: AtomicBool::new(false),
            tray_hidden: AtomicBool::new(false),
            shutdown_complete: AtomicBool::new(false),
        }
    }
}

#[derive(Serialize)]
struct ConfigStatus {
    #[serde(flatten)]
    config: config::Config,
    credential_status: std::collections::HashMap<String, &'static str>,
    ready: bool,
    credential_error: Option<String>,
    platform: platform::PlatformInfo,
    tray_available: bool,
}
#[tauri::command]
async fn get_config() -> Result<ConfigStatus, String> {
    tauri::async_runtime::spawn_blocking(read_config)
        .await
        .map_err(|e| e.to_string())?
}
fn read_config() -> Result<ConfigStatus, String> {
    let _guard = config::CONFIG_LOCK.lock().unwrap();
    let mut cfg = config::load()?;
    cfg.deepgram_key = None;
    cfg.openai_key = None;
    let (credential_status, mut ready, mut credential_error) = secure::status(&cfg);
    if let Ok((speech, translation)) = cfg.selected() {
        for profile in [speech, translation].into_iter().filter(|p| p.managed()) {
            if let Err(reason) = providers::Connection::check_model(profile) {
                ready = false;
                credential_error = Some(format!("{} — {reason}", profile.name));
                break;
            }
        }
    }
    for profile in &mut cfg.profiles {
        profile.credential_ref = None;
    }
    Ok(ConfigStatus {
        config: cfg,
        credential_status,
        ready,
        credential_error,
        platform: platform::info(),
        tray_available: tray::AVAILABLE.load(Ordering::SeqCst),
    })
}
#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct SetConfigArgs {
    config: config::Config,
    #[serde(default)]
    credential_changes: Vec<secure::CredentialChange>,
}
#[tauri::command]
async fn set_config(app: AppHandle, args: SetConfigArgs) -> Result<(), String> {
    tauri::async_runtime::spawn_blocking(move || save_config(app, args))
        .await
        .map_err(|e| e.to_string())?
}
fn save_config(app: AppHandle, args: SetConfigArgs) -> Result<(), String> {
    let _guard = config::CONFIG_LOCK.lock().unwrap();
    let old = config::load()?;
    let mut cfg = args.config;
    for profile in &mut cfg.profiles {
        profile.model = profile.model.trim().into();
        profile.name = profile.name.trim().into();
        profile.endpoint = profile.endpoint.trim().into();
    }
    cfg.validate()?;
    // Geometry belongs to the overlay; a stale settings form must not overwrite it.
    cfg.overlay_x = old.overlay_x;
    cfg.overlay_y = old.overlay_y;
    cfg.overlay_width = old.overlay_width;
    cfg.overlay_height = old.overlay_height;
    secure::save(&old, &mut cfg, args.credential_changes)?;
    if cfg.ui_language != old.ui_language {
        app.state::<AppState>().set_language(&cfg.ui_language);
        let handle = app.clone();
        if let Err(e) = app.run_on_main_thread(move || {
            let labels = handle.state::<AppState>().labels();
            tray::relabel(&handle, &labels);
            if let Some(window) = handle.get_webview_window("overlay") {
                let _ = window.set_title(&labels.overlay_title());
            }
        }) {
            log::warn!("Failed to refresh native labels: {e}");
        }
    }
    app.state::<AppState>()
        .close_to_tray
        .store(cfg.close_to_tray, Ordering::SeqCst);
    app.state::<AppState>()
        .minimize_to_tray
        .store(cfg.minimize_to_tray, Ordering::SeqCst);
    let _ = app.emit("config-changed", ());
    Ok(())
}
#[derive(Deserialize)]
struct TestArgs {
    profile: providers::Profile,
    key: Option<String>,
}

#[derive(Serialize)]
struct TestResult {
    elapsed_ms: u64,
    warning: Option<String>,
}

#[tauri::command]
async fn test_connection(args: TestArgs) -> Result<TestResult, String> {
    let connection = tauri::async_runtime::spawn_blocking(move || {
        let _guard = config::CONFIG_LOCK.lock().unwrap();
        let mut profile = args.profile;
        profile.credential_ref = config::load()?
            .profile(&profile.id)
            .filter(|saved| saved.same_target(&profile))
            .and_then(|saved| saved.credential_ref.clone());
        secure::connection(&profile, args.key)
    })
    .await
    .map_err(|e| e.to_string())??;
    let managed = connection.profile.managed();
    let started = std::time::Instant::now();
    let connection = connection.prepare().await?;
    let startup = started.elapsed().as_millis();
    let started = std::time::Instant::now();
    if connection.profile.translates() {
        translate::probe(&connection).await
    } else {
        recognition::probe(&connection).await
    }
    .map_err(|e| e.to_string())?;
    let elapsed_ms = started.elapsed().as_millis() as u64;
    let mut notes = Vec::new();
    if managed {
        notes.push(format!("Подготовка модели заняла {startup} мс."));
    }
    if matches!(
        connection.profile.protocol,
        providers::Protocol::WhisperCpp
            | providers::Protocol::AudioTranscriptions
            | providers::Protocol::ManagedWhisper
    ) && elapsed_ms > recognition::PROBE_MS
    {
        notes.push("Обработка тестового звука дольше самого фрагмента. Субтитры могут отставать. Попробуйте меньшую модель.".into());
    }
    Ok(TestResult {
        elapsed_ms,
        warning: (!notes.is_empty()).then(|| notes.join(" ")),
    })
}

#[tauri::command]
async fn list_output_devices() -> Result<Vec<audio::OutputDevice>, String> {
    tauri::async_runtime::spawn_blocking(audio::list_output_devices)
        .await
        .map_err(|e| e.to_string())?
        .map_err(|e| format!("{e:#}"))
}
impl Session {
    fn start_audio(&mut self) -> Result<(), String> {
        let rt = self.rt.clone();
        let tx = self.audio_tx.clone();
        let (capture, mut errors) = audio::AudioCapture::start(
            tx.clone(),
            rt.cfg.audio_device.as_deref(),
            rt.level.clone(),
            rt.dropped.clone(),
        )
        .map_err(|e| e.to_string())?;
        rt.paused.store(false, Ordering::Relaxed);
        self.audio_task = Some(tokio::spawn(async move {
            // The monitor owns the stream. Release the device on pause, failure
            // or when recognition exits, even before the user ends the session.
            let error = tokio::select! {
                _ = tx.closed() => None,
                error = errors.recv() => error,
            };
            drop(capture);
            rt.level.store(0, Ordering::Relaxed);
            if let Some(error) = error {
                rt.paused.store(true, Ordering::Relaxed);
                rt.status("error", Some(format!("Аудиоустройство отключено: {error}. Восстановите подключение и нажмите «Продолжить».")));
            }
        }));
        Ok(())
    }

    async fn stop_audio(&mut self) {
        if let Some(task) = self.audio_task.take() {
            task.abort();
            let _ = task.await;
        }
        self.rt.level.store(0, Ordering::Relaxed);
    }
}
#[tauri::command]
async fn start_session(
    app: AppHandle,
    state: State<'_, AppState>,
    title: Option<String>,
    demo: Option<bool>,
) -> Result<(), String> {
    let mut guard = state.session.lock().await;
    if state.closing.load(Ordering::SeqCst) {
        return Err("Приложение завершает работу".into());
    }
    if guard.is_some() {
        return Err("Сессия уже запущена".into());
    }
    let cancelled = state.starting.notified();
    let demo = demo.unwrap_or(false);
    let (cfg, connections) = tauri::async_runtime::spawn_blocking(move || {
        let _guard = config::CONFIG_LOCK.lock().unwrap();
        let mut cfg = config::load()?;
        cfg.deepgram_key = None;
        cfg.openai_key = None;
        let connections = if demo {
            cfg.source_language = "en".into();
            cfg.target_language = "ru".into();
            cfg.save_history = false;
            cfg.validate_common()?;
            None
        } else {
            cfg.validate_common()?;
            let (speech, translation) = cfg.selected()?;
            Some((
                secure::connection(speech, None)?,
                secure::connection(translation, None)?,
            ))
        };
        Ok::<_, String>((cfg, connections))
    })
    .await
    .map_err(|e| e.to_string())??;
    if state.closing.load(Ordering::SeqCst) {
        return Err("Приложение завершает работу".into());
    }
    // Load both models before capture, so startup cannot overflow the audio buffer.
    let route = connections.as_ref().map(|(speech, translation)| {
        format!(
            "Звук → {} · Текст, контекст и словарь → {}",
            speech.profile.recipient(),
            translation.profile.recipient()
        )
    });
    let loading = connections
        .as_ref()
        .filter(|(speech, translation)| speech.profile.managed() || translation.profile.managed())
        .map(|_| std::time::Instant::now());
    let connections = if let Some((speech, translation)) = connections {
        tokio::select! {
            _ = cancelled => return Err("Запуск отменён".into()),
            result = async { tokio::try_join!(speech.prepare(), translation.prepare()) } => Some(result?),
        }
    } else {
        None
    };
    let title = title
        .unwrap_or_default()
        .trim()
        .chars()
        .take(120)
        .collect::<String>();
    let title = if title.is_empty() {
        if demo {
            state.labels().text("Знакомство с переводчиком").into()
        } else {
            state.labels().text("Новая сессия").into()
        }
    } else {
        title
    };
    let rt = Arc::new(Runtime::new(Some(app.clone()), cfg, title));
    if let Some(started) = loading {
        rt.metrics.prepared(started.elapsed());
    }
    let (audio_tx, audio_rx) = mpsc::channel(50);
    let (stop, stop_rx) = watch::channel(false);
    let mut session = Session {
        audio_tx,
        stop,
        tasks: vec![],
        audio_task: None,
        rt: rt.clone(),
        demo,
    };
    if !demo {
        session.start_audio()?;
    }
    *state.current.lock().unwrap() = Some(rt.clone());
    rt.update(|v| {
        v.demo = demo;
        v.route = route;
    });
    rt.persist(&rt.record.lock().unwrap());
    if let Some((speech, translation)) = connections {
        let (jobs_tx, jobs_rx) = mpsc::channel(32);
        let (previews_tx, previews_rx) = watch::channel(None);
        session.tasks.push(tokio::spawn(recognition::run(
            speech,
            audio_rx,
            jobs_tx,
            previews_tx,
            rt.clone(),
            stop_rx,
        )));
        session.tasks.push(tokio::spawn(coordinator::run(
            jobs_rx,
            previews_rx,
            translation,
            rt.clone(),
        )));
    } else {
        session
            .tasks
            .push(tokio::spawn(run_demo(rt.clone(), stop_rx)));
    }
    *guard = Some(session);
    if let Some(w) = app.get_webview_window("overlay") {
        let _ = w.show();
    }
    Ok(())
}
async fn run_demo(rt: Arc<Runtime>, mut stop: watch::Receiver<bool>) {
    rt.status("listening", None);
    let phrases = [
        (
            "Thanks for joining today. Could you tell me about yourself?",
            "Спасибо, что присоединились. Расскажите немного о себе.",
        ),
        (
            "I build reliable products and enjoy solving difficult problems.",
            "Я создаю надёжные продукты и люблю решать сложные задачи.",
        ),
        (
            "How do you approach a project with a tight deadline?",
            "Как вы подходите к проекту с жёсткими сроками?",
        ),
        (
            "First, I identify the most important outcome and break the work into small steps.",
            "Сначала определяю главный результат и разбиваю работу на небольшие шаги.",
        ),
        (
            "Clear communication helps the team make better decisions.",
            "Понятная коммуникация помогает команде принимать лучшие решения.",
        ),
    ];
    for (source, translated) in phrases {
        let source_words: Vec<_> = source.split_whitespace().collect();
        let target_words: Vec<_> = translated.split_whitespace().collect();
        for step in 0..source_words.len() + 4 {
            loop {
                if *stop.borrow() {
                    return;
                }
                if !rt.paused.load(Ordering::Relaxed) {
                    break;
                }
                tokio::select! { _ = tokio::time::sleep(Duration::from_millis(100)) => {}, _ = stop.changed() => return }
            }
            let spoken = (step + 1).min(source_words.len());
            let translated_count = (step.saturating_sub(1) * target_words.len()
                / source_words.len())
            .min(target_words.len());
            rt.update(|v| {
                v.source = source_words[..spoken].join(" ");
                v.current = target_words[..translated_count].join(" ");
                v.translation_source = v.source.clone();
                v.provisional = true;
            });
            tokio::select! { _ = tokio::time::sleep(Duration::from_millis(210)) => {}, _ = stop.changed() => return }
        }
        let id = rt.add_source(source);
        rt.complete(id, Ok(translated.into()));
        tokio::select! { _ = tokio::time::sleep(Duration::from_secs(2)) => {}, _ = stop.changed() => return }
        rt.update(|v| v.source.clear());
    }
    rt.paused.store(false, Ordering::Relaxed);
    rt.status(
        "demo_complete",
        Some("Демонстрация завершена. Нажмите «Завершить», чтобы начать свою сессию.".into()),
    );
}
#[tauri::command]
async fn pause_session(state: State<'_, AppState>) -> Result<(), String> {
    let mut guard = state.session.lock().await;
    let s = guard.as_mut().ok_or("Нет активной сессии")?;
    if s.demo && s.rt.snapshot().status == "demo_complete" {
        return Ok(());
    }
    s.rt.paused.store(true, Ordering::Relaxed);
    s.stop_audio().await;
    if !s.demo {
        // An empty packet marks the pause after all PCM already captured.
        tokio::time::timeout(Duration::from_secs(1), s.audio_tx.send(Vec::new()))
            .await
            .map_err(|_| "Распознавание не успело обработать паузу")?
            .map_err(|_| "Распознавание остановлено. Начните новый сеанс.")?;
    }
    s.rt.update(|_| {});
    Ok(())
}
#[tauri::command]
async fn resume_session(state: State<'_, AppState>) -> Result<(), String> {
    let mut guard = state.session.lock().await;
    let s = guard.as_mut().ok_or("Нет активной сессии")?;
    if !s.rt.paused.load(Ordering::Relaxed) {
        return Ok(());
    }
    if s.demo {
        s.rt.paused.store(false, Ordering::Relaxed);
    } else {
        s.stop_audio().await;
        if s.audio_tx.is_closed() {
            return Err("Остановите сессию и запустите заново после исправления настроек".into());
        }
        s.start_audio()?;
    }
    s.rt.update(|v| {
        if v.status == "error" && !s.rt.paused.load(Ordering::Relaxed) {
            v.status = "listening".into();
            v.message = None;
        }
    });
    Ok(())
}
#[tauri::command]
async fn stop_session(app: AppHandle, state: State<'_, AppState>) -> Result<(), String> {
    state.starting.notify_waiters();
    let mut guard = state.session.lock().await;
    if let Some(mut s) = guard.take() {
        s.stop_audio().await;
        s.rt.status("stopping", None);
        let _ = s.stop.send(true);
        // Drain final recognition + queued translations within a bounded shutdown.
        let local = !s.demo
            && s.rt
                .cfg
                .selected()
                .is_ok_and(|(speech, translation)| speech.is_local() || translation.is_local());
        let deadline =
            tokio::time::Instant::now() + Duration::from_secs(if local { 60 } else { 8 });
        for mut task in s.tasks.drain(..) {
            if tokio::time::timeout_at(deadline, &mut task).await.is_err() {
                task.abort();
                let _ = task.await;
            }
        }
        s.rt.finish();
    }
    if let Some(w) = app.get_webview_window("overlay") {
        let _ = w.hide();
    }
    Ok(())
}
#[tauri::command]
fn get_session_state(state: State<'_, AppState>) -> View {
    state
        .current
        .lock()
        .unwrap()
        .as_ref()
        .map(|r| r.snapshot())
        .unwrap_or_default()
}
#[tauri::command]
fn get_metrics(state: State<'_, AppState>) -> metrics::MetricsSnapshot {
    state
        .current
        .lock()
        .unwrap()
        .as_ref()
        .map(|r| r.metrics.snapshot())
        .unwrap_or_else(|| metrics::Metrics::new().snapshot())
}
#[tauri::command]
async fn list_sessions() -> Result<Vec<history::Summary>, String> {
    tauri::async_runtime::spawn_blocking(history::list)
        .await
        .map_err(|e| e.to_string())?
}
#[tauri::command]
async fn get_session(id: String, state: State<'_, AppState>) -> Result<history::Record, String> {
    let current = state.current.lock().unwrap().clone();
    tauri::async_runtime::spawn_blocking(move || {
        if let Some(rt) = current {
            let record = rt.record.lock().unwrap();
            if record.id == id {
                return Ok(record.clone());
            }
        }
        history::read(&id)
    })
    .await
    .map_err(|e| e.to_string())?
}
#[tauri::command]
fn delete_session(app: AppHandle, id: String, state: State<'_, AppState>) -> Result<(), String> {
    let mut current = state.current.lock().unwrap();
    let deleting = current
        .as_ref()
        .map(|rt| rt.snapshot())
        .filter(|v| v.session_id.as_ref() == Some(&id));
    if deleting.as_ref().is_some_and(|v| v.active) {
        return Err("Сначала завершите сессию".into());
    }
    std::fs::remove_file(history::path(&id)?).map_err(|e| e.to_string())?;
    if deleting.is_some() {
        *current = None;
        let mut idle = View::default();
        idle.advance();
        let _ = app.emit("session-state", idle);
    }
    Ok(())
}
#[derive(Deserialize)]
struct Geometry {
    x: f64,
    y: f64,
    width: f64,
    height: f64,
}
#[tauri::command]
async fn save_overlay_geometry(args: Geometry) -> Result<(), String> {
    tauri::async_runtime::spawn_blocking(move || save_geometry(args))
        .await
        .map_err(|e| e.to_string())?
}
fn save_geometry(args: Geometry) -> Result<(), String> {
    if ![args.x, args.y, args.width, args.height]
        .iter()
        .all(|v| v.is_finite())
        || args.width < 280.0
        || args.height < 120.0
    {
        return Err("Некорректная геометрия окна".into());
    }
    let _guard = config::CONFIG_LOCK.lock().unwrap();
    let mut cfg = config::load()?;
    cfg.overlay_x = Some(args.x);
    cfg.overlay_y = Some(args.y);
    cfg.overlay_width = Some(args.width);
    cfg.overlay_height = Some(args.height);
    config::save(&cfg).map_err(|e| e.to_string())
}
#[tauri::command]
fn toggle_overlay(app: AppHandle) -> Result<(), String> {
    let w = app
        .get_webview_window("overlay")
        .ok_or("Окно субтитров недоступно")?;
    if w.is_visible().map_err(|e| e.to_string())? {
        w.hide()
    } else {
        w.show()
    }
    .map_err(|e| e.to_string())
}
#[tauri::command]
fn reset_overlay(app: AppHandle) -> Result<(), String> {
    let w = app
        .get_webview_window("overlay")
        .ok_or("Окно субтитров недоступно")?;
    w.set_size(tauri::LogicalSize::new(640.0, 260.0))
        .map_err(|e| e.to_string())?;
    if !platform::info().wayland {
        w.center().map_err(|e| e.to_string())?;
    }
    w.show().map_err(|e| e.to_string())
}
#[tauri::command]
async fn export_session(
    app: AppHandle,
    state: State<'_, AppState>,
    id: String,
    format: String,
) -> Result<Option<String>, String> {
    use tauri_plugin_dialog::DialogExt;
    let labels = state.labels();
    let mut record = get_session(id, state).await?;
    if format != "json" {
        for entry in &mut record.entries {
            if entry.translation.is_empty() {
                let fallback = entry.error.as_deref().unwrap_or("Перевод не завершён");
                entry.error = Some(labels.text(fallback).into());
            }
        }
    }
    let content = export_text(&record, &format)?;
    let name = format!("babelhack-{}.{}", record.id, format);
    let ext = format.clone();
    let file = tauri::async_runtime::spawn_blocking(move || {
        app.dialog()
            .file()
            .add_filter(labels.text("Лента разговора"), &[&ext])
            .set_file_name(&name)
            .blocking_save_file()
    })
    .await
    .map_err(|e| e.to_string())?;
    let Some(file) = file else {
        return Ok(None);
    };
    let path = file.into_path().map_err(|e| e.to_string())?;
    std::fs::write(&path, content).map_err(|e| e.to_string())?;
    Ok(Some(path.display().to_string()))
}
fn export_text(r: &history::Record, format: &str) -> Result<String, String> {
    match format {
        "json" => serde_json::to_string_pretty(r).map_err(|e| e.to_string()),
        "txt" | "md" => Ok(format!(
            "{}\n{} → {}\n\n{}",
            r.title,
            r.source_language,
            r.target_language,
            r.entries
                .iter()
                .map(|e| format!(
                    "[{}:{:02}]\n{}\n{}\n",
                    e.timestamp_ms / 60000,
                    e.timestamp_ms / 1000 % 60,
                    e.source,
                    if e.translation.is_empty() {
                        e.error.as_deref().unwrap_or("Перевод не завершён")
                    } else {
                        &e.translation
                    }
                ))
                .collect::<Vec<_>>()
                .join("\n")
        )),
        _ => Err("Допустимые форматы: txt, md, json".into()),
    }
}
pub fn run() {
    init_logging();
    tauri::Builder::default()
        .manage(AppState::new())
        .invoke_handler(tauri::generate_handler![
            tray::tray_action,
            tray::close_main_window,
            tray::minimize_main_window,
            get_config,
            set_config,
            test_connection,
            model_files::list_models,
            model_files::download_model,
            model_files::cancel_download,
            model_files::import_model,
            model_files::remove_model,
            list_output_devices,
            start_session,
            pause_session,
            resume_session,
            stop_session,
            get_session_state,
            get_metrics,
            list_sessions,
            get_session,
            delete_session,
            save_overlay_geometry,
            toggle_overlay,
            reset_overlay,
            export_session
        ])
        .plugin(tauri_plugin_autostart::init(
            tauri_plugin_autostart::MacosLauncher::LaunchAgent,
            None,
        ))
        .plugin(tauri_plugin_dialog::init())
        .setup(|app| {
            // Still open the window so get_config can explain a broken profile.
            let cfg = config::load().unwrap_or_else(|e| {
                log::error!("{e}");
                config::Config::default()
            });
            app.state::<AppState>()
                .close_to_tray
                .store(cfg.close_to_tray, Ordering::SeqCst);
            app.state::<AppState>()
                .minimize_to_tray
                .store(cfg.minimize_to_tray, Ordering::SeqCst);
            app.state::<AppState>().set_language(&cfg.ui_language);
            if let Err(e) = tray::setup(app.handle()) {
                log::warn!("Tray unavailable; normal window close/minimize retained: {e}");
            }
            let migration_app = app.handle().clone();
            tauri::async_runtime::spawn_blocking(move || {
                secure::migrate_legacy_keys();
                let _ = migration_app.emit("config-changed", ());
            });
            use tauri_plugin_global_shortcut::{GlobalShortcutExt, ShortcutState};
            if !platform::info().wayland
                && app
                    .handle()
                    .plugin(tauri_plugin_global_shortcut::Builder::new().build())
                    .map_err(|e| log::warn!("Global shortcuts unavailable: {e}"))
                    .is_ok()
            {
                if let Err(e) =
                    app.global_shortcut()
                        .on_shortcut(platform::shortcut(), |app, _, event| {
                            if event.state == ShortcutState::Pressed {
                                let _ = toggle_overlay(app.clone());
                            }
                        })
                {
                    log::warn!("Hotkey unavailable: {e}");
                }
            }
            let mut builder = tauri::WebviewWindowBuilder::new(
                app,
                "overlay",
                tauri::WebviewUrl::App("index.html".into()),
            )
            .title(app.state::<AppState>().labels().overlay_title())
            .inner_size(640.0, 260.0)
            .min_inner_size(280.0, 120.0)
            .decorations(false)
            // Native shadows add a white frame/second corner on Windows.
            // The overlay owns its rounded outline in CSS.
            .shadow(false)
            .always_on_top(true)
            .skip_taskbar(true)
            .resizable(true)
            .visible(false);
            #[cfg(not(target_os = "macos"))]
            {
                builder = builder.transparent(true);
            }
            if let (Some(w), Some(h)) = (cfg.overlay_width, cfg.overlay_height) {
                if w.is_finite() && h.is_finite() {
                    builder = builder.inner_size(w.clamp(280.0, 2000.0), h.clamp(120.0, 1200.0));
                }
            }
            let overlay = builder.build()?;
            if !platform::info().wayland {
                if let (Some(x), Some(y)) = (cfg.overlay_x, cfg.overlay_y) {
                    // Restore only positions that intersect a connected monitor (logical coordinates).
                    let visible = overlay.available_monitors()?.iter().any(|m| {
                        let pos = m.position().to_logical::<f64>(m.scale_factor());
                        let size = m.size().to_logical::<f64>(m.scale_factor());
                        x >= pos.x
                            && y >= pos.y
                            && x + 80.0 < pos.x + size.width
                            && y + 40.0 < pos.y + size.height
                    });
                    if visible {
                        let _ = overlay.set_position(tauri::LogicalPosition::new(x, y));
                    } else {
                        let _ = overlay.center();
                    }
                } else {
                    let _ = overlay.center();
                }
            }
            let main = app.get_webview_window("main").expect("main window");
            let handle = app.handle().clone();
            main.on_window_event(move |event| {
                if let tauri::WindowEvent::CloseRequested { api, .. } = event {
                    api.prevent_close();
                    if let Err(e) = tray::close_main_window(handle.clone()) {
                        let _ = handle.emit("tray-error", e);
                    }
                }
                if let tauri::WindowEvent::Resized(_) = event {
                    let state = handle.state::<AppState>();
                    if state.minimize_to_tray.load(Ordering::SeqCst)
                        && !state.tray_hidden.load(Ordering::SeqCst)
                        && handle
                            .get_webview_window("main")
                            .is_some_and(|w| w.is_minimized().unwrap_or(false))
                    {
                        let _ = tray::hide_main(&handle);
                    }
                }
            });
            Ok(())
        })
        .build(tauri::generate_context!())
        .expect("error while building application")
        .run(|app, event| {
            #[cfg(target_os = "macos")]
            if matches!(event, tauri::RunEvent::Reopen { .. }) {
                let _ = tray::show_main(app);
            }
            if let tauri::RunEvent::ExitRequested { api, .. } = event {
                let state = app.state::<AppState>();
                // Cmd+Q and OS Quit must drain owned requests just like closing the main window.
                if state.shutdown_complete.load(Ordering::SeqCst) {
                    return;
                }
                api.prevent_exit();
                begin_exit(app);
            }
        });
}
fn begin_exit(app: &AppHandle) {
    let state = app.state::<AppState>();
    if state.closing.swap(true, Ordering::SeqCst) {
        return;
    }
    let _ = app.emit("app-exiting", ());
    let app = app.clone();
    tauri::async_runtime::spawn(async move {
        let _ = stop_session(app.clone(), app.state::<AppState>()).await;
        app.state::<AppState>()
            .shutdown_complete
            .store(true, Ordering::SeqCst);
        app.exit(0);
    });
}

fn init_logging() {
    let path = config::config_path().with_file_name("app.log");
    if let Some(dir) = path.parent() {
        let _ = std::fs::create_dir_all(dir);
    }
    // Keep diagnostic logs bounded; transcript content and credentials are never logged.
    if std::fs::metadata(&path).is_ok_and(|m| m.len() > 2_000_000) {
        let _ = std::fs::rename(&path, path.with_extension("previous.log"));
    }
    let mut builder =
        env_logger::Builder::from_env(env_logger::Env::default().default_filter_or("info"));
    if let Ok(file) = std::fs::OpenOptions::new()
        .create(true)
        .append(true)
        .open(path)
    {
        builder.target(env_logger::Target::Pipe(Box::new(file)));
    }
    let _ = builder.try_init();
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn export_preserves_unicode_and_failed_source() {
        let mut r = history::Record::new(&config::Config::default(), "Тест".into());
        r.entries.push(history::Entry {
            id: 1,
            timestamp_ms: 65000,
            source: "Hello".into(),
            translation: "Привет".into(),
            error: None,
        });
        let text = export_text(&r, "txt").unwrap();
        assert!(text.contains("[1:05]"));
        assert!(text.contains("Привет"));
        assert!(export_text(&r, "exe").is_err());
        assert!(serde_json::from_str::<history::Record>(&export_text(&r, "json").unwrap()).is_ok());
    }
}
