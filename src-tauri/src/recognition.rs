use crate::{
    coordinator::Job,
    providers::{Connection, Protocol},
    runtime::Runtime,
    transcript::{SourceSnapshot, TranscriptReconciler},
};
use anyhow::{anyhow, bail, Context};
use std::{
    sync::{atomic::Ordering, Arc},
    time::Duration,
};
use tokio::sync::{mpsc, watch};

mod segments;
mod stream;

#[cfg(test)]
pub fn synthetic_speech(filename: &str) -> Vec<u8> {
    let path = std::path::Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("../artifacts")
        .join(filename);
    let bytes = std::fs::read(path)
        .expect("Generate a 16kHz mono WAV fixture using scripts/generate-smoke-audio.ps1");
    assert_eq!(&bytes[..4], b"RIFF");
    let mut offset = 12;
    while offset + 8 <= bytes.len() {
        let n = u32::from_le_bytes(bytes[offset + 4..offset + 8].try_into().unwrap()) as usize;
        if &bytes[offset..offset + 4] == b"data" {
            assert!(n > 0);
            return bytes[offset + 8..offset + 8 + n].to_vec();
        }
        offset += 8 + n + n % 2;
    }
    panic!("No data chunk in synthetic recording");
}

// For the local integration tests, start llama-server with the Qwen fixture:
// -m qwen.gguf --host 127.0.0.1 --port 18181 --alias babelhack --offline
// --no-webui --ctx-size 4096 --parallel 1 --temp 0 --seed 42
#[cfg(test)]
async fn verify_local_translation(current: String) {
    use crate::{
        config::Config,
        metrics::Metrics,
        providers::{Auth, Profile, ResponseMode},
        translate,
    };

    let snapshot = SourceSnapshot {
        current,
        committed: String::new(),
        is_final: true,
    };
    for mode in [ResponseMode::Full, ResponseMode::Stream] {
        let profile = Profile {
            endpoint: "http://127.0.0.1:18181/v1/chat/completions".into(),
            model: "babelhack".into(),
            auth: Auth::None,
            credential_ref: None,
            response_mode: mode,
            ..Profile::openai()
        };
        let client = translate::Client::new(Connection::new(profile, None).unwrap()).unwrap();
        let mut updates = Vec::new();
        let started = std::time::Instant::now();
        let text = tokio::time::timeout(
            Duration::from_secs(60),
            translate::stream_translation(
                &snapshot,
                &client,
                &Config::default(),
                &Metrics::new(),
                |text, complete| updates.push((text.to_owned(), complete)),
            ),
        )
        .await
        .unwrap()
        .unwrap();
        println!(
            "{mode:?}, {:?}, {} updates: {text}",
            started.elapsed(),
            updates.len()
        );
        assert!(text.chars().any(|c| ('а'..='я').contains(&c)), "{text}");
        assert_eq!(updates.pop(), Some((text.clone(), true)));
        assert_eq!(!updates.is_empty(), mode == ResponseMode::Stream);
        assert!(updates
            .iter()
            .all(|(draft, done)| !done && text.starts_with(draft)));
    }
}

pub const PROBE_MS: u64 = 2000;

// Synthetic voiced vowels with short gaps. This exercises the audio path and
// measures processing time, not recognition accuracy or supported languages.
fn probe_pcm() -> Vec<u8> {
    let mut pcm = Vec::with_capacity(PROBE_MS as usize * 32);
    for formants in [
        [750, 1250, 2500],
        [250, 2250, 3000],
        [375, 875, 2375],
        [500, 1875, 2500],
    ] {
        for i in 0..8000 {
            let t = i as f32 / 16_000.0;
            let envelope = (t.min(0.42 - t) * 40.0).clamp(0.0, 1.0);
            let tone = |hz: i32| (std::f32::consts::TAU * hz as f32 * t).sin();
            let sample =
                tone(125) + tone(formants[0]) + 0.6 * tone(formants[1]) + 0.3 * tone(formants[2]);
            pcm.extend_from_slice(&((sample * envelope * 4500.0) as i16).to_le_bytes());
        }
    }
    pcm
}

/// Never capture from a device while checking an untested endpoint.
pub async fn probe(connection: &Connection) -> anyhow::Result<()> {
    let pcm = probe_pcm();
    tokio::time::timeout(Duration::from_secs(30), async {
        match connection.profile.protocol {
            Protocol::Deepgram | Protocol::Vosk => stream::probe(connection, &pcm).await,
            Protocol::ManagedWhisper | Protocol::WhisperCpp | Protocol::AudioTranscriptions => {
                segments::probe(connection, &pcm).await
            }
            Protocol::ManagedLlama | Protocol::ChatCompletions => {
                bail!("Этот протокол не поддерживает распознавание")
            }
        }
    })
    .await
    .context("Истекло время проверки распознавания")?
    .map_err(|error| anyhow!("{error}"))
}

pub async fn run(
    connection: Connection,
    audio: mpsc::Receiver<Vec<u8>>,
    jobs: mpsc::Sender<Job>,
    previews: watch::Sender<Option<SourceSnapshot>>,
    rt: Arc<Runtime>,
    mut stop: watch::Receiver<bool>,
) {
    let output = Output {
        jobs,
        previews,
        rt: &rt,
    };
    let stopping = stop.clone();
    let work = async {
        match connection.profile.protocol {
            Protocol::Deepgram | Protocol::Vosk => {
                stream::run(&connection, audio, &output, stopping).await
            }
            Protocol::ManagedWhisper | Protocol::WhisperCpp | Protocol::AudioTranscriptions => {
                segments::run(&connection, audio, &output, stopping).await
            }
            Protocol::ManagedLlama | Protocol::ChatCompletions => {
                bail!("Этот протокол не поддерживает распознавание")
            }
        }
    };
    tokio::pin!(work);
    // Reserve part of the shared shutdown budget for translating the last segment.
    let drain = Duration::from_secs(if connection.profile.is_local() { 30 } else { 6 });
    let result = tokio::select! {
        result = &mut work => result,
        _ = stop.changed() => tokio::time::timeout(drain, work)
            .await.unwrap_or_else(|_| Err(anyhow!("Не все фразы распознаны до остановки"))),
    };
    if let Err(error) = result {
        rt.paused.store(true, Ordering::Relaxed);
        rt.status("error", Some(format!("Распознавание: {error}")));
    }
}

/// Every recognizer commits through the same ordered translation queue.
struct Output<'a> {
    rt: &'a Runtime,
    jobs: mpsc::Sender<Job>,
    previews: watch::Sender<Option<SourceSnapshot>>,
}

impl Output<'_> {
    fn publish(
        &self,
        snapshot: SourceSnapshot,
        reconciler: &TranscriptReconciler,
        speech_end: Option<std::time::Instant>,
    ) -> anyhow::Result<()> {
        // A new sentence can commit its predecessor and have its own interim.
        let preview = if snapshot.is_final {
            let next = reconciler.preview();
            self.rt
                .update(|v| v.source = next.as_ref().unwrap_or(&snapshot).current.clone());
            self.enqueue(snapshot, speech_end)?;
            next
        } else {
            self.rt.update(|v| v.source = snapshot.current.clone());
            Some(snapshot)
        };
        self.previews.send_replace(preview);
        Ok(())
    }

    fn enqueue(
        &self,
        snapshot: SourceSnapshot,
        speech_end: Option<std::time::Instant>,
    ) -> anyhow::Result<()> {
        let id = self.rt.add_source(&snapshot.current);
        if self
            .jobs
            .try_send(Job {
                id,
                snapshot,
                speech_end,
            })
            .is_err()
        {
            self.rt.complete(
                id,
                Err("Очередь перевода переполнена. Исходный текст сохранён.".into()),
            );
            bail!("Очередь перевода недоступна. Начните новую сессию");
        }
        if id >= 10000 {
            bail!("Очередь: достигнут лимит 10 000 фраз. Начните новую сессию");
        }
        Ok(())
    }

    fn finish(&self, reconciler: &mut TranscriptReconciler) -> anyhow::Result<()> {
        let remaining = reconciler
            .flush()
            .map(|snapshot| self.enqueue(snapshot, None));
        self.previews.send_replace(None);
        if let Some(interim) = reconciler.take_interim() {
            let id = self.rt.add_source(&interim);
            self.rt.complete(
                id,
                Err(
                    "Распознавание прервано: это предварительный текст, требующий проверки.".into(),
                ),
            );
        }
        remaining.transpose()?;
        Ok(())
    }
}
