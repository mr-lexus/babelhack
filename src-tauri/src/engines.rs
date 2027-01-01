//! Only fixed executables in the platform's engine directory may be launched.
//! A model selection is an opaque registry ID, never a command.
use crate::providers::{Acceleration, Auth, Connection, Protocol};
use anyhow::{bail, ensure, Context};
use std::{
    path::{Path, PathBuf},
    process::Stdio,
    sync::Arc,
    time::Duration,
};
use tokio::{
    io::{AsyncReadExt, AsyncWriteExt},
    process::{Child, Command},
    sync::Mutex,
    time::{sleep, timeout},
};

pub struct Engine {
    child: Child,
}

#[cfg(windows)]
pub fn engines_dir() -> Result<PathBuf, String> {
    let exe = std::env::current_exe().map_err(|_| "Не удалось определить путь приложения")?;
    Ok(exe
        .parent()
        .ok_or("Не найдена папка приложения")?
        .join("engines"))
}

// Keep optional binaries outside signed .app bundles and read-only AppImages.
// Importing a profile or changing BABELHACK_DATA_DIR must never select code.
#[cfg(not(windows))]
pub fn engines_dir() -> Result<PathBuf, String> {
    dirs::data_local_dir()
        .filter(|root| root.is_absolute())
        .map(|root| root.join("BabelHack").join("engines"))
        .ok_or_else(|| "Не удалось определить путь приложения".into())
}

fn executable_path(dir: &Path, name: &str) -> anyhow::Result<PathBuf> {
    let path = dir.join(format!("{name}{}", std::env::consts::EXE_SUFFIX));
    ensure!(path.is_file(), "Установите пакет Babel Hack Engines.");
    Ok(path)
}

fn command(dir: &Path, name: &str) -> anyhow::Result<Command> {
    let mut command = Command::new(executable_path(dir, name)?);
    command
        .current_dir(dir)
        .kill_on_drop(true)
        .stdin(Stdio::null())
        .stdout(Stdio::null())
        .stderr(Stdio::null());
    // Avoid inheriting runtime overrides for host, model source, tools or secrets.
    command.env_clear();
    for var in [
        "SystemRoot",
        "WINDIR",
        "TEMP",
        "TMP",
        "TMPDIR",
        "HOME",
        "USERPROFILE",
        "LANG",
        "LOCALAPPDATA",
        "XDG_RUNTIME_DIR",
        "CUDA_VISIBLE_DEVICES",
    ] {
        if let Some(value) = std::env::var_os(var) {
            command.env(var, value);
        }
    }
    #[cfg(windows)]
    command.creation_flags(0x08000000);
    Ok(command)
}

impl Connection {
    pub fn check_model(profile: &crate::providers::Profile) -> Result<PathBuf, String> {
        let (kind, executable) = if profile.translates() {
            ("llama", "llama-server")
        } else {
            ("whisper", "babelhack-whisper")
        };
        let path = crate::model_files::resolve(&profile.model, kind)?;
        executable_path(&engines_dir()?, executable).map_err(|e| e.to_string())?;
        Ok(path)
    }

    pub async fn prepare(self) -> Result<Self, String> {
        if !self.profile.managed() {
            return Ok(self);
        }
        let model = Self::check_model(&self.profile)?;
        timeout(
            Duration::from_secs(90),
            self.launch(&engines_dir()?, &model),
        )
        .await
        .map_err(|_| "Превышено время запуска модели. Выберите меньшую модель.")?
        .map_err(|e| e.to_string())
    }

    async fn launch(mut self, dir: &Path, model: &Path) -> anyhow::Result<Self> {
        let gpu = self.profile.acceleration == Acceleration::Gpu;
        let child = match self.profile.protocol {
            Protocol::ManagedWhisper => {
                let mut child = command(dir, "babelhack-whisper")?
                    .arg(model)
                    .arg(if gpu { "gpu" } else { "cpu" })
                    .stdin(Stdio::piped())
                    .stdout(Stdio::piped())
                    .spawn()
                    .context("Не удалось запустить распознавание")?;
                let ready = child.stdout.as_mut().unwrap().read_u32_le().await.context(
                    "Не удалось загрузить Whisper. Проверьте формат модели и доступную память.",
                )?;
                ensure!(ready == 0, "Несовместимая версия движка Whisper");
                child
            }
            Protocol::ManagedLlama => {
                let port = std::net::TcpListener::bind(("127.0.0.1", 0))?
                    .local_addr()?
                    .port();
                let key = uuid::Uuid::new_v4().to_string();
                let mut child = command(dir, "llama-server")?
                    .arg("--model")
                    .arg(model)
                    .args([
                        "--host",
                        "127.0.0.1",
                        "--port",
                        &port.to_string(),
                        "--alias",
                        "babelhack",
                        "--offline",
                        "--no-webui",
                        "--ctx-size",
                        "4096",
                        "--parallel",
                        "1",
                        // Greedy decoding keeps repeated phrases stable on small models.
                        "--temp",
                        "0",
                        "--gpu-layers",
                        if gpu { "auto" } else { "0" },
                    ])
                    .env("LLAMA_API_KEY", &key)
                    .spawn()
                    .context("Не удалось запустить переводчик")?;
                let base = format!("http://127.0.0.1:{port}");
                let mut profile = self.profile;
                profile.protocol = Protocol::ChatCompletions;
                profile.model = "babelhack".into();
                profile.endpoint = format!("{base}/v1/chat/completions");
                profile.auth = Auth::Bearer;
                self = Self::new(profile, Some(key)).map_err(anyhow::Error::msg)?;
                let http = self.http_client()?;
                loop {
                    if child.try_wait()?.is_some() {
                        bail!("Переводчик остановился. Проверьте версию движка, модель и доступную память.");
                    }
                    // Require the child to enforce authentication before sending text.
                    let url = format!("{base}/v1/models");
                    if let Ok(resp) = http.get(&url).timeout(Duration::from_secs(2)).send().await {
                        ensure!(
                            !resp.status().is_success(),
                            "Локальный сервер не проверяет ключ доступа"
                        );
                        if resp.status().as_u16() == 401
                            && self
                                .authorize(http.get(&url))
                                .timeout(Duration::from_secs(2))
                                .send()
                                .await
                                .is_ok_and(|r| r.status().is_success())
                        {
                            ensure!(child.try_wait()?.is_none(), "Локальный сервер остановлен");
                            break;
                        }
                    }
                    sleep(Duration::from_millis(150)).await;
                }
                child
            }
            _ => bail!("Это подключение не требует запуска движка"),
        };
        self.engine = Some(Arc::new(Mutex::new(Engine { child })));
        Ok(self)
    }

    pub async fn recognize_local(&self, pcm: &[u8], language: &str) -> anyhow::Result<String> {
        ensure!(
            language.len() == 2 && language.bytes().all(|b| b.is_ascii_lowercase()),
            "Проверьте язык распознавания"
        );
        ensure!(
            !pcm.is_empty() && pcm.len() <= 30 * 32000 && pcm.len().is_multiple_of(2),
            "Неверная длина аудиофрагмента"
        );
        let engine = self.engine.as_ref().context("Движок Whisper не запущен")?;
        let mut engine = engine.lock().await;
        let child = &mut engine.child;
        let input = child
            .stdin
            .as_mut()
            .context("Нет входного канала Whisper")?;
        input.write_u32_le(pcm.len() as u32).await?;
        input.write_all(language.as_bytes()).await?;
        input.write_all(pcm).await?;
        input.flush().await?;
        let output = child
            .stdout
            .as_mut()
            .context("Нет выходного канала Whisper")?;
        let size = output
            .read_u32_le()
            .await
            .context("Движок Whisper не ответил")? as usize;
        ensure!(size <= 64_000, "Слишком длинный ответ Whisper");
        let mut buf = vec![0; size];
        output.read_exact(&mut buf).await?;
        Ok(String::from_utf8(buf)?.trim().to_owned())
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::{config::Config, coordinator, providers::Profile, recognition, runtime::Runtime};
    use tokio::sync::{mpsc, watch};

    fn managed(translation: bool) -> Connection {
        let profile = Profile {
            protocol: if translation {
                Protocol::ManagedLlama
            } else {
                Protocol::ManagedWhisper
            },
            endpoint: String::new(),
            model: "fixture".into(),
            auth: Auth::None,
            credential_ref: None,
            ..Profile::openai()
        };
        Connection::new(profile, None).unwrap()
    }

    #[test]
    fn local_profiles_cannot_supply_a_url_or_key() {
        for translation in [true, false] {
            let mut profile = managed(translation).profile;
            assert_eq!(profile.translates(), translation);
            assert!(profile.is_local());
            profile.endpoint = "https://example.test/".into();
            assert!(profile.validate().is_err());
            profile.endpoint.clear();
            profile.auth = Auth::Bearer;
            assert!(profile.validate().is_err());
        }
    }

    #[tokio::test]
    #[ignore = "requires a local engines package and synthetic speech fixture, never calls a cloud API"]
    async fn local_speech_and_translation() {
        let root = Path::new(env!("CARGO_MANIFEST_DIR")).join("../artifacts/engines-build");
        let dir = root.join("engines");
        let pcm = crate::recognition::synthetic_speech("smoke-speech.wav");
        let start = std::time::Instant::now();
        let (speech, translation) = timeout(Duration::from_secs(90), async {
            let whisper = root.join("ggml-base.bin");
            let llama = root.join("qwen.gguf");
            tokio::try_join!(
                managed(false).launch(&dir, &whisper),
                managed(true).launch(&dir, &llama)
            )
        })
        .await
        .unwrap()
        .unwrap();
        let loaded = start.elapsed();
        let cfg = Config {
            save_history: false,
            ..Config::default()
        };
        let rt = Arc::new(Runtime::new(None, cfg, "Offline fixture".into()));
        let (audio, audio_rx) = mpsc::channel(50);
        let (jobs, jobs_rx) = mpsc::channel(32);
        let (draft, draft_rx) = watch::channel(None);
        let (stop, stop_rx) = watch::channel(false);
        // Replay identical utterances at capture speed. Flush the first two
        // through a pause marker, the last one through graceful shutdown.
        let play = async {
            for index in 0..3 {
                for frame in pcm.chunks(1280) {
                    audio.send(frame.to_vec()).await.unwrap();
                    sleep(Duration::from_millis(40)).await;
                }
                if index != 2 {
                    audio.send(Vec::new()).await.unwrap();
                }
            }
            stop.send(true).unwrap();
        };
        timeout(Duration::from_secs(90), async {
            tokio::join!(
                play,
                recognition::run(speech, audio_rx, jobs, draft, rt.clone(), stop_rx),
                coordinator::run(jobs_rx, draft_rx, translation, rt.clone())
            );
        })
        .await
        .unwrap();
        rt.finish();
        let view = rt.snapshot();
        assert_eq!(view.dropped_chunks, 0);
        assert_eq!(view.cues.len(), 3, "{:?}", view.message);
        let record = rt.record.lock().unwrap();
        for entry in &record.entries {
            println!("{} -> {}", entry.source, entry.translation);
            assert!(entry.source.to_lowercase().contains("experience"));
            assert!(entry.error.is_none(), "{:?}", entry.error);
            assert!(entry.translation.chars().any(|c| ('а'..='я').contains(&c)));
        }
        let stats = rt.metrics.snapshot();
        assert_eq!(stats.speech_to_first.count, 3);
        assert_eq!(stats.speech_to_final.count, 3);
        println!("Preparation {loaded:?}, audio {} ms per phrase, recognition {:?}, speech to first {:?}, speech to final {:?}",
            pcm.len()/32, stats.recognition, stats.speech_to_first, stats.speech_to_final);
    }
}
