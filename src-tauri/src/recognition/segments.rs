use super::Output;
use crate::{
    providers::{Connection, Protocol},
    transcript::TranscriptReconciler,
};
use anyhow::{bail, Context};
use reqwest::{multipart, Client};
use serde::Deserialize;
use std::{
    sync::atomic::Ordering,
    time::{Duration, Instant},
};
use tokio::sync::{mpsc, watch};

// The capture backend produces 40 ms frames, signed mono PCM16 LE at 16 kHz.
const FRAME: usize = 1_280;
const PRE_ROLL: usize = 5 * FRAME;
const PAUSE: usize = 12 * FRAME;
const MAX_SEGMENT: usize = 250 * FRAME;
const MIN_RMS: i64 = 128;
const SLOW: &str = "Распознавание медленнее речи. Выберите более быструю модель.";
const OVERLOADED: &str =
    "Очередь распознавания заполнена. Пропущен аудиофрагмент. Выберите более быструю модель.";

struct Segment {
    queued: Instant,
    speech_end: Instant,
    pcm: Vec<u8>,
    after_gap: bool,
}

#[derive(Default)]
struct Segmenter {
    pcm: Vec<u8>,
    last_voice: Option<Instant>,
    silence: usize,
}

impl Segmenter {
    fn push(&mut self, frame: &[u8]) -> Option<Segment> {
        // The controller inserts an empty frame after releasing a paused device.
        if frame.is_empty() {
            return self.finish();
        }
        let (samples, _) = frame.as_chunks::<2>();
        let energy: i64 = samples
            .iter()
            .map(|&pair| i64::from(i16::from_le_bytes(pair)).pow(2))
            .sum();
        self.pcm.extend_from_slice(frame);
        if energy >= MIN_RMS.pow(2) * samples.len() as i64 {
            self.last_voice = Some(Instant::now());
            self.silence = 0;
        } else if self.last_voice.is_some() {
            self.silence += frame.len();
        } else if self.pcm.len() > PRE_ROLL {
            self.pcm.drain(..self.pcm.len() - PRE_ROLL);
        }
        if self.silence >= PAUSE || self.pcm.len() >= MAX_SEGMENT {
            return self.finish();
        }
        None
    }

    fn finish(&mut self) -> Option<Segment> {
        let segment = std::mem::take(self);
        Some(Segment {
            speech_end: segment.last_voice?,
            queued: Instant::now(),
            pcm: segment.pcm,
            after_gap: false,
        })
    }
}

fn wav(pcm: &[u8]) -> Vec<u8> {
    let len = pcm.len() as u32;
    let mut wav = Vec::with_capacity(44 + pcm.len());
    wav.extend_from_slice(b"RIFF");
    wav.extend_from_slice(&(len + 36).to_le_bytes());
    wav.extend_from_slice(b"WAVEfmt ");
    wav.extend_from_slice(&16u32.to_le_bytes()); // fmt size
    wav.extend_from_slice(&1u16.to_le_bytes()); // PCM
    wav.extend_from_slice(&1u16.to_le_bytes()); // mono
    wav.extend_from_slice(&16_000u32.to_le_bytes());
    wav.extend_from_slice(&32_000u32.to_le_bytes());
    wav.extend_from_slice(&2u16.to_le_bytes());
    wav.extend_from_slice(&16u16.to_le_bytes());
    wav.extend_from_slice(b"data");
    wav.extend_from_slice(&len.to_le_bytes());
    wav.extend_from_slice(pcm);
    wav
}

#[derive(Deserialize)]
struct Transcript {
    text: String,
}

async fn transcribe(
    connection: &Connection,
    client: &Client,
    language: &str,
    pcm: &[u8],
) -> anyhow::Result<String> {
    let profile = &connection.profile;
    if profile.protocol == Protocol::ManagedWhisper {
        return tokio::time::timeout(
            Duration::from_secs(30),
            connection.recognize_local(pcm, language),
        )
        .await
        .context("Истекло время ожидания ответа Whisper")?;
    }
    let file = multipart::Part::bytes(wav(pcm))
        .file_name("speech.wav")
        .mime_str("audio/wav")?;
    let mut form = multipart::Form::new()
        .part("file", file)
        .text("language", language.to_owned())
        .text("response_format", "json");
    // whisper.cpp selects its model at server startup. Never send a local path.
    if profile.protocol == Protocol::AudioTranscriptions {
        form = form.text("model", profile.model.clone());
    }
    let mut response = connection
        .authorize(client.post(&profile.endpoint))
        .multipart(form)
        .timeout(Duration::from_secs(30))
        .send()
        .await
        .context("Не удалось отправить аудиофрагмент")?;
    if !response.status().is_success() {
        bail!(
            "Сервер распознавания вернул HTTP {}",
            response.status().as_u16()
        );
    }
    let mut bytes = Vec::new();
    while let Some(chunk) = response
        .chunk()
        .await
        .context("Не удалось прочитать ответ распознавания")?
    {
        if bytes.len() + chunk.len() > 1_048_576 {
            bail!("Слишком большой ответ распознавания");
        }
        bytes.extend_from_slice(&chunk);
    }
    let transcript: Transcript = serde_json::from_slice(&bytes)
        .context("Ожидался JSON с текстом распознанной фразы в поле text")?;
    Ok(transcript.text)
}

pub(super) async fn probe(connection: &Connection, pcm: &[u8]) -> anyhow::Result<()> {
    transcribe(connection, &connection.http_client()?, "en", pcm).await?;
    Ok(())
}

async fn collect_segments(
    mut audio: mpsc::Receiver<Vec<u8>>,
    tx: mpsc::Sender<Segment>,
    mut stop: watch::Receiver<bool>,
    mut on_drop: impl FnMut(u32),
) -> anyhow::Result<()> {
    let mut segmenter = Segmenter::default();
    let mut draining = false;
    let mut after_gap = false;
    loop {
        let frame = tokio::select! {
            _ = stop.changed(), if !draining => {
                audio.close();
                draining = true;
                continue;
            }
            frame = audio.recv() => frame,
            // Some loopback devices stop producing frames while silent.
            _ = tokio::time::sleep(Duration::from_millis(PAUSE as u64 / 32)),
                if segmenter.last_voice.is_some() && !draining => Some(Vec::new()),
        };
        let Some(frame) = frame else { break };
        if let Some(mut segment) = segmenter.push(&frame) {
            segment.after_gap = after_gap;
            // While live, drop a whole segment rather than blocking capture
            // and joining the audio on opposite sides of a missing frame.
            if draining {
                tx.send(segment).await?;
                after_gap = false;
            } else {
                match tx.try_send(segment) {
                    Ok(()) => after_gap = false,
                    Err(mpsc::error::TrySendError::Closed(_)) => break,
                    Err(mpsc::error::TrySendError::Full(segment)) => {
                        after_gap = true;
                        on_drop(segment.pcm.len().div_ceil(FRAME) as u32);
                    }
                }
            }
        }
    }
    if let Some(mut segment) = segmenter.finish() {
        segment.after_gap = after_gap;
        tx.send(segment).await?;
    }
    Ok(())
}

pub(super) async fn run(
    connection: &Connection,
    audio: mpsc::Receiver<Vec<u8>>,
    output: &Output<'_>,
    stop: watch::Receiver<bool>,
) -> anyhow::Result<()> {
    let client = connection.http_client()?;
    let rt = output.rt;
    let (tx, mut rx) = mpsc::channel::<Segment>(3);
    rt.status("listening", None);
    // Segment incoming frames concurrently with one ordered HTTP request.
    // Both futures belong to the session, including during cancellation.
    let capture = collect_segments(audio, tx, stop, |count| {
        rt.dropped.fetch_add(count, Ordering::Relaxed);
        rt.update(|v| v.message = Some(OVERLOADED.into()));
    });
    let recognize = async {
        let mut reconciler = TranscriptReconciler::new();
        while let Some(Segment {
            queued,
            speech_end,
            pcm,
            after_gap,
        }) = rx.recv().await
        {
            if after_gap {
                reconciler = TranscriptReconciler::new();
            }
            let started = Instant::now();
            rt.metrics
                .push_backlog(queued.elapsed().as_secs_f64() * 1000.0);
            let text = transcribe(connection, &client, &rt.cfg.source_language, &pcm).await?;
            let elapsed = started.elapsed();
            rt.metrics.push_recognition(elapsed.as_secs_f64() * 1000.0);
            if rx.is_empty() {
                rt.update(|v| {
                    if v.message.as_deref() == Some(SLOW) {
                        v.message = None;
                    }
                });
            } else if elapsed > Duration::from_millis(pcm.len() as u64 / 32)
                && !rt.paused.load(Ordering::Relaxed)
            {
                rt.update(|v| {
                    if v.message.is_none() {
                        v.message = Some(SLOW.into());
                    }
                });
            }
            if let Some(snapshot) = reconciler.complete_utterance(&text) {
                output.publish(snapshot, &reconciler, Some(speech_end))?;
            }
        }
        Ok::<_, anyhow::Error>(())
    };
    tokio::try_join!(capture, recognize)?;
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::providers::{Auth, Profile};
    use tokio::{
        io::{AsyncBufReadExt, AsyncReadExt, AsyncWriteExt, BufReader},
        net::TcpListener,
    };

    #[test]
    fn silence_is_bounded_and_never_uploaded() {
        let mut s = Segmenter::default();
        for _ in 0..400 {
            assert!(s.push(&[0; FRAME]).is_none());
            assert!(s.pcm.len() <= PRE_ROLL);
        }
        assert!(s.finish().is_none());
    }

    #[tokio::test]
    async fn overload_drops_a_whole_segment_and_marks_the_next_as_discontinuous() {
        let (frames, source) = mpsc::channel(8);
        let (tx, mut rx) = mpsc::channel(1);
        let (stop, stopping) = watch::channel(false);
        let (drops, mut reported) = mpsc::unbounded_channel();
        let capture = collect_segments(source, tx, stopping, |count| drops.send(count).unwrap());
        let simulate = async {
            for byte in [1, 2] {
                frames.send(vec![byte; FRAME]).await.unwrap();
                frames.send(Vec::new()).await.unwrap();
            }
            assert_eq!(reported.recv().await, Some(1));
            let first = rx.recv().await.unwrap();
            assert_eq!(first.pcm, vec![1; FRAME]);
            assert!(!first.after_gap);
            frames.send(vec![3; FRAME]).await.unwrap();
            stop.send(true).unwrap();
            let last = rx.recv().await.unwrap();
            assert!(last.after_gap);
            assert_eq!(last.pcm, vec![3; FRAME]);
            assert!(rx.recv().await.is_none());
        };
        tokio::time::timeout(Duration::from_secs(2), async {
            let (result, ()) = tokio::join!(capture, simulate);
            result.unwrap();
        })
        .await
        .unwrap();
    }

    #[tokio::test]
    #[ignore = "local whisper.cpp on 127.0.0.1:18080, synthetic WAV only"]
    async fn local_whisper_cpp_synthetic_speech() {
        whisper_speech_fixture().await;
    }

    #[tokio::test]
    #[ignore = "local whisper.cpp :18080 and llama-server :18181 on 127.0.0.1, synthetic WAV only"]
    async fn local_whisper_cpp_with_llama() {
        crate::recognition::verify_local_translation(whisper_speech_fixture().await).await;
    }

    async fn whisper_speech_fixture() -> String {
        let connection = Connection::new(
            Profile {
                protocol: Protocol::WhisperCpp,
                auth: Auth::None,
                model: String::new(),
                endpoint: "http://127.0.0.1:18080/inference".into(),
                credential_ref: None,
                ..Profile::openai()
            },
            None,
        )
        .unwrap();
        let pcm = crate::recognition::synthetic_speech("smoke-speech.wav");
        let client = connection.http_client().unwrap();
        let mut segmenter = Segmenter::default();
        let mut words = Vec::new();
        for frame in pcm.chunks(FRAME).chain([&[][..]]) {
            if let Some(segment) = segmenter.push(frame) {
                words.push(
                    transcribe(&connection, &client, "en", &segment.pcm)
                        .await
                        .unwrap(),
                );
            }
        }
        let text = words.join(" ");
        assert!(text.to_lowercase().contains("experience"), "{text}");
        println!("whisper.cpp: {text}");
        text.trim().to_owned()
    }

    #[test]
    fn pause_stop_and_maximum_length_preserve_accepted_audio() {
        let mut s = Segmenter::default();
        let voiced = [0x12; FRAME];
        for _ in 0..250 {
            assert!(s.push(&[0; FRAME]).is_none());
        }
        assert!(s.push(&voiced).is_none());
        let last_voice = s.last_voice.unwrap();
        for _ in 1..12 {
            assert!(s.push(&[0; FRAME]).is_none());
        }
        let first = s.push(&[0; FRAME]).unwrap();
        assert_eq!(first.speech_end, last_voice);
        assert!(first.queued >= last_voice);
        assert_eq!(first.pcm.len(), PRE_ROLL + FRAME + PAUSE);
        assert_eq!(&first.pcm[PRE_ROLL..PRE_ROLL + FRAME], voiced);
        for _ in 1..250 {
            assert!(s.push(&voiced).is_none());
        }
        assert_eq!(s.push(&voiced).unwrap().pcm.len(), MAX_SEGMENT);
        assert!(s.push(&voiced).is_none());
        assert_eq!(s.push(&[]).unwrap().pcm, voiced);
        assert!(s.push(&[]).is_none());
        assert!(s.push(&voiced).is_none());
        assert_eq!(s.finish().unwrap().pcm, voiced);
    }

    #[test]
    fn wav_header_describes_captured_pcm() {
        let data = wav(&[0x01, 0x80, 0x02, 0x7f]);
        assert_eq!(&data[0..4], b"RIFF");
        assert_eq!(&data[4..8], &40u32.to_le_bytes());
        assert_eq!(&data[8..16], b"WAVEfmt ");
        assert_eq!(&data[22..24], &1u16.to_le_bytes());
        assert_eq!(&data[24..28], &16_000u32.to_le_bytes());
        assert_eq!(&data[34..36], &16u16.to_le_bytes());
        assert_eq!(&data[36..40], b"data");
        assert_eq!(&data[40..44], &4u32.to_le_bytes());
        assert_eq!(&data[44..], &[0x01, 0x80, 0x02, 0x7f]);
    }

    #[tokio::test]
    async fn multipart_uses_the_selected_protocol_and_no_user_audio() {
        for (protocol, auth, path) in [
            (Protocol::WhisperCpp, Auth::None, "/inference"),
            (
                Protocol::AudioTranscriptions,
                Auth::Bearer,
                "/custom/audio/transcriptions",
            ),
        ] {
            let listener = TcpListener::bind("127.0.0.1:0").await.unwrap();
            let connection = Connection::new(
                Profile {
                    protocol,
                    auth,
                    model: "test-model".into(),
                    endpoint: format!("http://{}{path}", listener.local_addr().unwrap()),
                    credential_ref: None,
                    ..Profile::openai()
                },
                Some("synthetic-key".into()),
            )
            .unwrap();
            let mock = tokio::spawn(async move {
                let (mut socket, _) = listener.accept().await.unwrap();
                let mut reader = BufReader::new(&mut socket);
                let mut headers = String::new();
                while !headers.ends_with("\r\n\r\n") {
                    assert!(reader.read_line(&mut headers).await.unwrap() > 0);
                }
                let size = headers
                    .to_lowercase()
                    .lines()
                    .find_map(|line| line.strip_prefix("content-length: "))
                    .unwrap()
                    .parse::<usize>()
                    .unwrap();
                let mut body = vec![0; size];
                reader.read_exact(&mut body).await.unwrap();
                let reply = r#"{"text":"ok"}"#;
                let message = format!(
                    "HTTP/1.1 200 OK\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{reply}",
                    reply.len()
                );
                socket.write_all(message.as_bytes()).await.unwrap();
                (headers, body)
            });
            crate::recognition::probe(&connection).await.unwrap();
            let (headers, body) = mock.await.unwrap();
            assert!(headers.starts_with(&format!("POST {path} ")));
            let with_key = auth == Auth::Bearer;
            assert_eq!(
                headers
                    .to_ascii_lowercase()
                    .contains("authorization: bearer synthetic-key"),
                with_key
            );
            let data = String::from_utf8_lossy(&body);
            assert_eq!(data.contains("name=\"model\"\r\n\r\ntest-model"), with_key);
            assert!(data.contains("name=\"language\"\r\n\r\nen"));
            assert!(data.contains("filename=\"speech.wav\""));
            let offset = body.windows(4).position(|w| w == b"RIFF").unwrap();
            let synthetic = wav(&crate::recognition::probe_pcm());
            assert_eq!(synthetic.len(), 64044);
            assert!(body[offset..].starts_with(&synthetic));
        }
    }
}
