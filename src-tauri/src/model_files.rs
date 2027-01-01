use crate::config;
use futures_util::StreamExt;
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use std::{
    collections::BTreeMap,
    fs,
    io::Read,
    path::{Path, PathBuf},
    sync::{LazyLock, Mutex},
    time::{Duration, Instant},
};
use tauri::{AppHandle, Emitter};
use tauri_plugin_dialog::DialogExt;
use tokio::{io::AsyncWriteExt, sync::watch};
use uuid::Uuid;

struct CatalogEntry {
    id: &'static str,
    name: &'static str,
    kind: &'static str,
    bytes: u64,
    sha256: &'static str,
    license: &'static str,
    source: &'static str,
    url: &'static str,
}

// Immutable upstream revisions. Sizes and SHA-256 are the LFS metadata for
// these specific files, independent of the CDN serving the bytes.
const CATALOG: [CatalogEntry; 2] = [
    CatalogEntry {
        id: "whisper-base",
        name: "Whisper Base · многоязычная",
        kind: "whisper",
        bytes: 147_951_465,
        sha256: "60ed5bc3dd14eea856493d334349b405782ddcaf0028d4b5df4088345fba2efe",
        license: "MIT",
        source: "https://huggingface.co/ggerganov/whisper.cpp",
        url: "https://huggingface.co/ggerganov/whisper.cpp/resolve/5359861c739e955e79d9a303bcbc70fb988958b1/ggml-base.bin",
    },
    CatalogEntry {
        id: "qwen2.5-1.5b-instruct-q4-k-m",
        name: "Qwen2.5 1.5B Instruct · Q4_K_M",
        kind: "llama",
        bytes: 1_117_320_736,
        sha256: "6a1a2eb6d15622bf3c96857206351ba97e1af16c30d7a74ee38970e434e9407e",
        license: "Apache-2.0",
        source: "https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF",
        url: "https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF/resolve/91cad51170dc346986eccefdc2dd33a9da36ead9/qwen2.5-1.5b-instruct-q4_k_m.gguf",
    },
];

#[derive(Serialize)]
pub struct ModelFile {
    pub id: String,
    pub name: String,
    pub kind: String,
    pub bytes: u64,
    pub installed: bool,
    pub managed: bool,
    pub license: String,
    pub source: String,
}

#[derive(Clone, Serialize)]
struct Progress<'a> {
    id: &'a str,
    downloaded: u64,
    total: u64,
}

// Only app-owned downloads have a generated filename. An imported file is
// always a reference to the original and never a deletion target.
#[derive(Serialize, Deserialize)]
enum Location {
    Download {
        token: String,
    },
    Import {
        path: PathBuf,
        kind: String,
        bytes: u64,
    },
}

type Registry = BTreeMap<String, Location>;
static REGISTRY_LOCK: Mutex<()> = Mutex::new(());
static TRANSFERS: LazyLock<Mutex<BTreeMap<String, watch::Sender<bool>>>> =
    LazyLock::new(|| Mutex::new(BTreeMap::new()));

fn root() -> PathBuf {
    config::config_path().with_file_name("models")
}

fn catalog(id: &str) -> Result<&'static CatalogEntry, String> {
    CATALOG
        .iter()
        .find(|m| m.id == id)
        .ok_or_else(|| "Модель отсутствует в каталоге".into())
}

fn load(dir: &Path) -> Result<Registry, String> {
    match fs::read(dir.join("registry.json")) {
        Ok(bytes) => {
            serde_json::from_slice(&bytes).map_err(|_| "Повреждён список локальных моделей".into())
        }
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => Ok(Registry::new()),
        Err(e) => Err(format!("Не удалось прочитать список моделей. {e}")),
    }
}

fn save(dir: &Path, entries: &Registry) -> Result<(), String> {
    config::write_json(&dir.join("registry.json"), entries)
        .map_err(|e| format!("Не удалось сохранить список моделей. {e}"))
}

fn managed_path(dir: &Path, spec: &CatalogEntry, token: &str) -> Result<PathBuf, String> {
    let uuid = Uuid::parse_str(token).map_err(|_| "Некорректный идентификатор файла модели")?;
    let ext = if spec.kind == "whisper" {
        "bin"
    } else {
        "gguf"
    };
    Ok(dir.join(format!("{}-{uuid}.{ext}", spec.id)))
}

fn inspect(path: &Path, kind: &str) -> Result<u64, String> {
    let metadata = fs::symlink_metadata(path).map_err(|_| "Файл модели недоступен")?;
    if !metadata.is_file() || metadata.len() < 24 {
        return Err("Выберите непустой файл модели".into());
    }
    let mut signature = [0; 4];
    fs::File::open(path)
        .and_then(|mut file| file.read_exact(&mut signature))
        .map_err(|_| "Не удалось прочитать заголовок модели")?;
    // whisper.cpp reads GGML_FILE_MAGIC (0x67676d6c) in little endian.
    match kind {
        "whisper" if signature == 0x67676d6cu32.to_le_bytes() => Ok(metadata.len()),
        "llama" if signature == *b"GGUF" => Ok(metadata.len()),
        "whisper" => Err("Выберите модель Whisper в формате GGML".into()),
        "llama" => Err("Выберите модель перевода в формате GGUF".into()),
        _ => Err("Неизвестный тип модели".into()),
    }
}

fn checked_path(dir: &Path, id: &str, kind: &str, location: &Location) -> Result<PathBuf, String> {
    let (path, expected, bytes) = match location {
        Location::Download { token } => {
            let spec = catalog(id)?;
            (managed_path(dir, spec, token)?, spec.kind, spec.bytes)
        }
        Location::Import { path, kind, bytes } => (path.clone(), kind.as_str(), *bytes),
    };
    if expected != kind || !path.is_absolute() {
        return Err("Выберите модель нужного типа".into());
    }
    if inspect(&path, kind)? != bytes {
        return Err("Размер файла модели изменился".into());
    }
    Ok(path)
}

pub fn resolve(id: &str, kind: &str) -> Result<PathBuf, String> {
    let dir = root();
    // Registry writes always replace the complete document atomically.
    let entries = load(&dir)?;
    let location = entries
        .get(id)
        .ok_or("Сначала скачайте или импортируйте модель")?;
    checked_path(&dir, id, kind, location)
}

fn imported(id: &str, path: &Path, kind: &str, bytes: u64) -> ModelFile {
    ModelFile {
        id: id.into(),
        name: path
            .file_name()
            .unwrap_or_default()
            .to_string_lossy()
            .into_owned(),
        kind: kind.into(),
        bytes,
        installed: inspect(path, kind) == Ok(bytes),
        managed: false,
        license: "Уточните у автора модели".into(),
        source: String::new(),
    }
}

fn list(dir: &Path) -> Result<Vec<ModelFile>, String> {
    let entries = load(dir)?;
    let mut files = Vec::new();
    for spec in &CATALOG {
        files.push(ModelFile {
            id: spec.id.into(),
            name: spec.name.into(),
            kind: spec.kind.into(),
            bytes: spec.bytes,
            installed: entries
                .get(spec.id)
                .is_some_and(|entry| checked_path(dir, spec.id, spec.kind, entry).is_ok()),
            managed: true,
            license: spec.license.into(),
            source: spec.source.into(),
        });
    }
    for (id, location) in &entries {
        if let Location::Import { path, kind, bytes } = location {
            files.push(imported(id, path, kind, *bytes));
        }
    }
    Ok(files)
}

#[tauri::command]
pub async fn list_models() -> Result<Vec<ModelFile>, String> {
    tokio::task::spawn_blocking(|| list(&root()))
        .await
        .map_err(|e| e.to_string())?
}

fn register(dir: &Path, path: PathBuf, kind: String) -> Result<ModelFile, String> {
    if !path.is_absolute() {
        return Err("Выберите локальный файл модели".into());
    }
    let bytes = inspect(&path, &kind)?;
    let _guard = REGISTRY_LOCK.lock().unwrap();
    let mut entries = load(dir)?;
    let id = entries
        .iter()
        .find_map(|(id, entry)| match entry {
            Location::Import { path: old, .. } if old == &path => Some(id.clone()),
            _ => None,
        })
        .unwrap_or_else(|| Uuid::new_v4().to_string());
    let info = imported(&id, &path, &kind, bytes);
    entries.insert(id, Location::Import { path, kind, bytes });
    save(dir, &entries)?;
    Ok(info)
}

#[tauri::command]
pub async fn import_model(app: AppHandle, kind: String) -> Result<Option<ModelFile>, String> {
    tokio::task::spawn_blocking(move || {
        let picker = app.dialog().file();
        let picker = match kind.as_str() {
            "whisper" => picker.add_filter("Whisper GGML", &["bin", "ggml"]),
            "llama" => picker.add_filter("GGUF", &["gguf"]),
            _ => return Err("Неизвестный тип модели".into()),
        };
        let Some(file) = picker.blocking_pick_file() else {
            return Ok(None);
        };
        let path = file
            .into_path()
            .map_err(|_| "Выберите локальный файл модели")?;
        register(&root(), path, kind).map(Some)
    })
    .await
    .map_err(|e| e.to_string())?
}

struct Transfer(&'static str);

impl Transfer {
    fn start(id: &'static str) -> Result<(Self, watch::Receiver<bool>), String> {
        let mut active = TRANSFERS.lock().unwrap();
        if active.contains_key(id) {
            return Err("Модель уже скачивается".into());
        }
        let (tx, rx) = watch::channel(false);
        active.insert(id.into(), tx);
        Ok((Self(id), rx))
    }
}

impl Drop for Transfer {
    fn drop(&mut self) {
        TRANSFERS.lock().unwrap().remove(self.0);
    }
}

// The temporary file is created exclusively. A failed transfer must never
// remove or truncate an existing file, even if a filename collides.
struct PendingFile(PathBuf);

impl Drop for PendingFile {
    fn drop(&mut self) {
        if let Err(e) = fs::remove_file(&self.0) {
            if e.kind() != std::io::ErrorKind::NotFound {
                log::warn!("Не удалось убрать временный файл модели. {e}");
            }
        }
    }
}

fn download_client() -> Result<reqwest::Client, String> {
    reqwest::Client::builder()
        .https_only(true)
        .referer(false)
        .redirect(reqwest::redirect::Policy::custom(|attempt| {
            let url = attempt.url();
            let host = url.host_str().unwrap_or_default();
            if attempt.previous().len() <= 5
                && url.scheme() == "https"
                && (host == "huggingface.co"
                    || host.ends_with(".huggingface.co")
                    || host.ends_with(".hf.co"))
            {
                attempt.follow()
            } else {
                attempt.stop()
            }
        }))
        .connect_timeout(Duration::from_secs(15))
        .read_timeout(Duration::from_secs(60))
        .build()
        .map_err(|_| "Не удалось создать клиент загрузки".into())
}

fn check_integrity(spec: &CatalogEntry, bytes: u64, hash: Sha256) -> Result<(), String> {
    if bytes != spec.bytes {
        return Err("Размер файла модели не совпадает с каталогом".into());
    }
    if format!("{:x}", hash.finalize()) != spec.sha256 {
        return Err("SHA-256 файла модели не совпадает с каталогом".into());
    }
    Ok(())
}

async fn write_download(
    response: reqwest::Response,
    file: fs::File,
    spec: &CatalogEntry,
    progress: impl Fn(u64),
) -> Result<(), String> {
    if response.status() != reqwest::StatusCode::OK {
        return Err(format!(
            "Сервер загрузки вернул HTTP {}",
            response.status().as_u16()
        ));
    }
    if response
        .content_length()
        .is_some_and(|len| len != spec.bytes)
    {
        return Err("Размер загружаемой модели не совпадает с каталогом".into());
    }
    let mut output =
        tokio::io::BufWriter::with_capacity(256 * 1024, tokio::fs::File::from_std(file));
    let mut body = response.bytes_stream();
    let mut written = 0;
    let mut hash = Sha256::new();
    let mut last_report = Instant::now();
    progress(0);
    while let Some(chunk) = body.next().await {
        let chunk = chunk.map_err(|_| "Загрузка модели прервана. Проверьте соединение.")?;
        written += chunk.len() as u64;
        if written > spec.bytes {
            return Err("Файл модели превышает размер из каталога".into());
        }
        output
            .write_all(&chunk)
            .await
            .map_err(|e| format!("Не удалось записать модель. {e}"))?;
        hash.update(&chunk);
        if last_report.elapsed() >= Duration::from_millis(150) && written < spec.bytes {
            progress(written);
            last_report = Instant::now();
        }
    }
    check_integrity(spec, written, hash)?;
    output.flush().await.map_err(|e| e.to_string())?;
    output
        .get_ref()
        .sync_all()
        .await
        .map_err(|e| e.to_string())?;
    Ok(())
}

fn publish(dir: &Path, spec: &CatalogEntry, temp: &Path, token: String) -> Result<(), String> {
    let _guard = REGISTRY_LOCK.lock().unwrap();
    let mut entries = load(dir)?;
    let target = managed_path(dir, spec, &token)?;
    fs::rename(temp, &target).map_err(|e| format!("Не удалось сохранить модель. {e}"))?;
    entries.insert(spec.id.into(), Location::Download { token });
    if let Err(error) = save(dir, &entries) {
        fs::remove_file(target)
            .map_err(|e| format!("{error} Не удалось убрать файл модели. {e}"))?;
        return Err(error);
    }
    Ok(())
}

#[tauri::command]
pub async fn download_model(app: AppHandle, id: String) -> Result<(), String> {
    let spec = catalog(&id)?;
    let (_transfer, mut cancel) = Transfer::start(spec.id)?;
    let dir = root();
    if load(&dir)?
        .get(spec.id)
        .is_some_and(|entry| checked_path(&dir, spec.id, spec.kind, entry).is_ok())
    {
        return Err("Модель уже установлена".into());
    }
    fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    let token = Uuid::new_v4().to_string();
    let path = dir.join(format!("{token}.part"));
    let file = fs::File::create_new(&path)
        .map_err(|e| format!("Не удалось создать временный файл. {e}"))?;
    let temp = PendingFile(path);
    let emit = |downloaded| {
        let progress = Progress {
            id: spec.id,
            downloaded,
            total: spec.bytes,
        };
        if let Err(e) = app.emit("model-progress", progress) {
            log::warn!("Не удалось передать прогресс загрузки. {e}");
        }
    };
    tokio::select! {
        biased;
        _ = cancel.changed() => return Err("Загрузка отменена".into()),
        result = async {
            let response = download_client()?.get(spec.url).send().await
                .map_err(|_| "Не удалось подключиться к источнику модели. Проверьте соединение.")?;
            write_download(response, file, spec, emit).await
        } => result?,
    }
    // Atomically stop accepting cancellation before publishing the file.
    {
        let _active = TRANSFERS.lock().unwrap();
        if *cancel.borrow() {
            return Err("Загрузка отменена".into());
        }
        drop(cancel);
    }
    tokio::task::spawn_blocking(move || publish(&dir, spec, &temp.0, token))
        .await
        .map_err(|e| e.to_string())??;
    emit(spec.bytes);
    Ok(())
}

#[tauri::command]
pub async fn cancel_download(id: String) -> Result<(), String> {
    let active = TRANSFERS.lock().unwrap();
    let tx = active.get(&id).ok_or("Модель не скачивается")?;
    tx.send(true).map_err(|_| "Загрузка уже завершается".into())
}

fn remove(dir: &Path, id: &str) -> Result<(), String> {
    if TRANSFERS.lock().unwrap().contains_key(id) {
        return Err("Сначала отмените загрузку модели".into());
    }
    let _guard = REGISTRY_LOCK.lock().unwrap();
    let mut entries = load(dir)?;
    let prior = entries.remove(id).ok_or("Модель не установлена")?;
    if let Location::Download { token } = prior {
        let spec = catalog(id)?;
        let path = managed_path(dir, spec, &token)?;
        if path.try_exists().map_err(|e| e.to_string())? {
            // A user could have replaced the file after the initial download.
            // Verify ownership by content before removing the managed copy.
            let size = inspect(&path, spec.kind)?;
            if size != spec.bytes {
                return Err("Файл модели заменён. Он сохранён на диске.".into());
            }
            let mut file = fs::File::open(&path).map_err(|e| e.to_string())?;
            let mut hash = Sha256::new();
            std::io::copy(&mut file, &mut hash).map_err(|e| e.to_string())?;
            check_integrity(spec, size, hash)?;
            drop(file);
            fs::remove_file(path).map_err(|e| format!("Не удалось удалить модель. {e}"))?;
        }
    }
    save(dir, &entries)
}

fn selected(cfg: &config::Config, id: &str) -> bool {
    [&cfg.speech_profile_id, &cfg.translation_profile_id]
        .into_iter()
        .filter_map(|profile_id| cfg.profile(profile_id))
        .any(|profile| profile.managed() && profile.model == id)
}

#[tauri::command]
pub async fn remove_model(
    state: tauri::State<'_, crate::AppState>,
    id: String,
) -> Result<(), String> {
    {
        let session = state
            .session
            .try_lock()
            .map_err(|_| "Дождитесь запуска или остановки сессии")?;
        if session.as_ref().is_some_and(|s| !s.demo)
            && state
                .current
                .lock()
                .unwrap()
                .as_ref()
                .is_some_and(|rt| selected(&rt.cfg, &id))
        {
            return Err("Модель используется сейчас. Сначала завершите сессию.".into());
        }
    }
    tokio::task::spawn_blocking(move || {
        if selected(&config::load()?, &id) {
            return Err(
                "Выберите другое подключение или модель и сохраните настройки перед удалением."
                    .into(),
            );
        }
        remove(&root(), &id)
    })
    .await
    .map_err(|e| e.to_string())?
}

#[cfg(test)]
mod tests {
    use super::*;

    fn temp_dir() -> PathBuf {
        let dir = std::env::temp_dir().join(format!("babelhack-models-{}", Uuid::new_v4()));
        fs::create_dir(&dir).unwrap();
        dir
    }

    #[test]
    fn protect_only_selected_managed_models() {
        let mut cfg = config::Config::default();
        let id = CATALOG[1].id;
        cfg.profiles[1].model = id.into();
        assert!(!selected(&cfg, id));
        cfg.profiles[1].protocol = crate::providers::Protocol::ManagedLlama;
        assert!(selected(&cfg, id));
        cfg.translation_profile_id.clear();
        assert!(!selected(&cfg, id));
        cfg.profiles[0].model = CATALOG[0].id.into();
        cfg.profiles[0].protocol = crate::providers::Protocol::ManagedWhisper;
        assert!(selected(&cfg, CATALOG[0].id));
    }

    #[test]
    fn imported_model_is_a_reference_and_must_match_its_engine() {
        let dir = temp_dir();
        let original = dir.join("external.gguf");
        fs::write(&original, b"GGUF01234567890123456789").unwrap();
        assert!(register(&dir, original.clone(), "whisper".into()).is_err());
        let info = register(&dir, original.clone(), "llama".into()).unwrap();
        assert!(info.installed && !info.managed);
        assert_eq!(
            register(&dir, original.clone(), "llama".into()).unwrap().id,
            info.id
        );
        let entries = load(&dir).unwrap();
        assert_eq!(entries.len(), 1);
        let location = entries.get(&info.id).unwrap();
        assert_eq!(
            checked_path(&dir, &info.id, "llama", location).unwrap(),
            original
        );
        assert!(checked_path(&dir, &info.id, "whisper", location).is_err());
        remove(&dir, &info.id).unwrap();
        assert!(original.is_file());
        assert_eq!(list(&dir).unwrap().len(), CATALOG.len());
        fs::remove_dir_all(dir).unwrap();
    }

    #[test]
    fn managed_deletion_rejects_replaced_files_and_paths_in_registry() {
        let dir = temp_dir();
        let token = Uuid::new_v4().to_string();
        let spec = &CATALOG[0];
        let path = managed_path(&dir, spec, &token).unwrap();
        fs::write(&path, b"lmgg01234567890123456789").unwrap();
        assert!(inspect(&path, "whisper").is_ok());
        save(
            &dir,
            &Registry::from([(spec.id.into(), Location::Download { token })]),
        )
        .unwrap();
        assert!(remove(&dir, spec.id).is_err());
        assert!(path.exists());
        assert!(managed_path(&dir, spec, "../external").is_err());
        assert!(catalog("../external").is_err());
        fs::remove_dir_all(dir).unwrap();
    }

    #[tokio::test]
    async fn transfer_is_cancellable_and_released_after_abort() {
        let id = "test-cancel";
        let (guard, mut cancel) = Transfer::start(id).unwrap();
        assert!(Transfer::start(id).is_err());
        cancel_download(id.into()).await.unwrap();
        cancel.changed().await.unwrap();
        assert!(*cancel.borrow());
        drop(guard);
        assert!(Transfer::start(id).is_ok());
    }

    #[tokio::test]
    async fn download_verifies_hash_and_size_and_cleans_up_temporary_data() {
        let dir = temp_dir();
        let spec = CatalogEntry {
            bytes: 3,
            sha256: "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
            ..CATALOG[0]
        };
        let path = dir.join("test.part");
        for data in ["abc", "ab", "abcd", "xyz"] {
            let file = fs::File::create_new(&path).unwrap();
            let pending = PendingFile(path.clone());
            let response =
                tokio_tungstenite::tungstenite::http::Response::new(reqwest::Body::from(data));
            let result = write_download(response.into(), file, &spec, |_| {}).await;
            assert_eq!(result.is_ok(), data == "abc");
            if result.is_ok() {
                assert_eq!(fs::read(&path).unwrap(), b"abc");
            }
            drop(pending);
            assert!(!path.exists());
        }
        fs::remove_dir_all(dir).unwrap();
    }
}
