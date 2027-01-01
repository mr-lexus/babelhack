use crate::transcript::{SourceSnapshot, TranscriptReconciler};
use anyhow::{bail, Context};
use serde::Deserialize;

#[derive(Deserialize)]
#[serde(tag = "type")]
enum Response {
    Results {
        channel: Channel,
        #[serde(default)]
        is_final: bool,
        #[serde(default)]
        speech_final: bool,
        #[serde(default)]
        from_finalize: bool,
    },
    UtteranceEnd,
    Metadata,
    Error,
    #[serde(other)]
    Other,
}
#[derive(Deserialize)]
struct Channel {
    alternatives: Vec<Alternative>,
}
#[derive(Deserialize)]
struct Alternative {
    transcript: String,
}

pub fn stream_url(endpoint: &str, model: &str, language: &str) -> anyhow::Result<String> {
    let mut url = url::Url::parse(endpoint).context("Некорректный адрес распознавания")?;
    url.query_pairs_mut().extend_pairs([
        ("model", model),
        ("language", language),
        ("encoding", "linear16"),
        ("sample_rate", "16000"),
        ("channels", "1"),
        ("interim_results", "true"),
        ("punctuate", "true"),
        ("smart_format", "true"),
        ("endpointing", "300"),
        ("utterance_end_ms", "1000"),
    ]);
    Ok(url.into())
}

pub fn decode(
    text: &str,
    reconciler: &mut TranscriptReconciler,
) -> anyhow::Result<Option<SourceSnapshot>> {
    let response: Response = serde_json::from_str(text).context("Некорректный ответ Deepgram")?;
    Ok(match response {
        Response::Results {
            is_final,
            speech_final,
            from_finalize,
            channel,
        } => {
            let text = channel
                .alternatives
                .first()
                .map_or("", |a| a.transcript.as_str());
            reconciler.update(text, is_final, speech_final || (is_final && from_finalize))
        }
        // Never forward server text. A gateway can echo credentials or a transcript.
        Response::Error => bail!("Deepgram сообщил об ошибке распознавания"),
        Response::UtteranceEnd | Response::Metadata | Response::Other => None,
    })
}

pub fn probe_response(text: &str) -> anyhow::Result<bool> {
    Ok(
        match serde_json::from_str::<Response>(text).context("Некорректный ответ Deepgram")?
        {
            Response::Results { .. } | Response::Metadata => true,
            Response::Error => bail!("Deepgram сообщил об ошибке распознавания"),
            _ => false,
        },
    )
}

#[cfg(test)]
mod tests {
    use super::*;
    use futures_util::{SinkExt, StreamExt};
    use std::time::Duration;
    use tokio_tungstenite::{
        connect_async,
        tungstenite::{client::IntoClientRequest, Message},
    };

    fn test_url(cfg: &crate::config::Config) -> String {
        stream_url(
            &crate::providers::Profile::deepgram().endpoint,
            &cfg.deepgram_model,
            &cfg.source_language,
        )
        .unwrap()
    }

    fn finalize_due(elapsed: Duration, has_interim: bool, stopping: bool) -> bool {
        !stopping && has_interim && elapsed >= Duration::from_millis(2400)
    }

    #[test]
    fn finalization_is_bounded_but_never_requested_for_silence_or_shutdown() {
        assert!(!finalize_due(Duration::from_millis(2399), true, false));
        assert!(finalize_due(Duration::from_millis(2400), true, false));
        assert!(!finalize_due(Duration::from_secs(10), false, false));
        assert!(!finalize_due(Duration::from_secs(10), true, true));
    }
    #[test]
    fn websocket_url_matches_pcm_and_contains_no_credentials() {
        let url = test_url(&crate::config::Config::default());
        assert!(url.contains("encoding=linear16"));
        assert!(url.contains("sample_rate=16000"));
        assert!(url.contains("utterance_end_ms=1000"));
        assert!(!url.contains("Token"));
    }

    #[test]
    fn custom_endpoint_model_and_language_are_sent_without_exposing_provider_errors() {
        let url = stream_url("ws://127.0.0.1:8181/listen", "custom&one", "de").unwrap();
        assert!(url.starts_with("ws://127.0.0.1:8181/listen?model=custom%26one&language=de&"));
        let private = r#"{"type":"Error","description":"private transcript"}"#;
        let mut reconciler = TranscriptReconciler::new();
        let error = decode(private, &mut reconciler).unwrap_err();
        assert!(!format!("{error:#}").contains("private"));
        assert!(!probe_response(r#"{"type":"Unknown"}"#).unwrap());
        assert!(probe_response(r#"{"type":"Metadata"}"#).unwrap());
    }
    #[test]
    fn handles_endpoint_and_metadata_frames() {
        let r: Response = serde_json::from_str(r#"{"type":"Results","channel":{"alternatives":[{"transcript":""}]},"is_final":true,"speech_final":true}"#).unwrap();
        assert!(matches!(
            r,
            Response::Results {
                speech_final: true,
                ..
            }
        ));
        assert!(matches!(
            serde_json::from_str::<Response>(r#"{"type":"Metadata"}"#).unwrap(),
            Response::Metadata
        ));
        assert!(matches!(
            serde_json::from_str::<Response>(r#"{"type":"UtteranceEnd"}"#).unwrap(),
            Response::UtteranceEnd
        ));
    }
    #[tokio::test]
    #[ignore = "real Deepgram with synthetic WAV, then real OpenAI; never captures system audio"]
    async fn live_coherent_audio_pipeline() {
        let cfg = crate::config::Config {
            source_language: "en".into(),
            target_language: "ru".into(),
            glossary: String::new(),
            ..crate::config::load().unwrap()
        };
        let key = crate::secure::get_deepgram_key().expect("Deepgram key required");
        let mut request = test_url(&cfg).into_client_request().unwrap();
        request
            .headers_mut()
            .insert("Authorization", format!("Token {key}").parse().unwrap());
        let root = std::path::Path::new(env!("CARGO_MANIFEST_DIR")).join("../artifacts");
        let mut pcm = crate::recognition::synthetic_speech("coherent-speech.wav");
        pcm.extend(vec![0; 64000]);
        let (mut ws, _) = connect_async(request).await.unwrap();
        let mut reconciler = TranscriptReconciler::new();
        let mut confirmed = Vec::new();
        let mut packets = Vec::new();
        let mut finals = Vec::new();
        let mut tick = tokio::time::interval(Duration::from_millis(40));
        let mut offset = 0;
        let mut closed = false;
        let start = std::time::Instant::now();
        tokio::time::timeout(Duration::from_secs(60), async {
            loop {
                tokio::select! {
                    _ = tick.tick() => {
                        if !closed {
                            if offset < pcm.len() {
                                let end = (offset+1280).min(pcm.len());
                                ws.send(Message::Binary(pcm[offset..end].to_vec().into())).await.unwrap();
                                offset = end;
                            } else {
                                ws.send(Message::Text(r#"{"type":"CloseStream"}"#.into())).await.unwrap();
                                closed = true;
                            }
                        }
                        if let Some(s) = reconciler.flush_due() { finals.push(s); }
                    }
                    message = ws.next() => {
                        match message {
                            Some(Ok(Message::Text(text))) => {
                                if let Response::Results { channel, is_final, speech_final, .. } = serde_json::from_str(&text).unwrap() {
                                    let text = channel.alternatives.first().map(|a| a.transcript.as_str()).unwrap_or("");
                                    if is_final && !text.is_empty() { confirmed.push(text.to_string()); }
                                    packets.push(serde_json::json!({"ms":start.elapsed().as_millis(), "text":text, "is_final":is_final, "speech_final":speech_final}));
                                    if let Some(s) = reconciler.update(text, is_final, speech_final) {
                                        if s.is_final { finals.push(s); }
                                    }
                                }
                            }
                            Some(Ok(Message::Close(_))) | None => break,
                            Some(Err(e)) => panic!("Deepgram replay failed: {e}"),
                            _ => {}
                        }
                    }
                }
            }
        }).await.expect("Synthetic Deepgram replay timed out");
        if let Some(s) = reconciler.flush() {
            finals.push(s);
        }
        assert_eq!(
            finals
                .iter()
                .map(|s| s.current.as_str())
                .collect::<Vec<_>>()
                .join(" "),
            confirmed.join(" "),
            "No confirmed word may be lost or duplicated"
        );
        assert!(
            reconciler.take_interim().is_none(),
            "CloseStream must finalize the last hypothesis"
        );
        assert!(
            !finals.is_empty() && finals.len() <= 2,
            "Two spoken sentences must not become fragment rows: {:?}",
            finals
        );
        assert!(finals
            .iter()
            .all(|s| s.current.split_whitespace().count() >= 10));
        let client =
            crate::translate::client(crate::secure::get_openai_key().expect("OpenAI key required"));
        let metrics = crate::metrics::Metrics::new();
        let mut result = Vec::new();
        for source in finals {
            let text = tokio::time::timeout(
                Duration::from_secs(20),
                crate::translate::stream_translation(&source, &client, &cfg, &metrics, |_, _| {}),
            )
            .await
            .unwrap()
            .unwrap();
            assert!(text.chars().any(|c| ('а'..='я').contains(&c)));
            result.push(serde_json::json!({"source":source.current, "translation":text}));
        }
        std::fs::write(
            root.join("coherent-audio-replay.json"),
            serde_json::to_vec_pretty(&serde_json::json!({"packets":packets, "sentences":result}))
                .unwrap(),
        )
        .unwrap();
        println!("Synthetic audio pipeline: {} ASR final packets -> {} coherent translation units; {} ms; {}", confirmed.len(), result.len(), start.elapsed().as_millis(), serde_json::to_string(&result).unwrap());
    }
    #[tokio::test]
    #[ignore = "uses saved Deepgram key and a generated synthetic PCM fixture"]
    async fn live_deepgram_synthetic_speech() {
        let key = crate::secure::get_deepgram_key().expect("Deepgram key required");
        let cfg = crate::config::Config {
            source_language: "en".into(),
            ..Default::default()
        };
        let mut request = test_url(&cfg).into_client_request().unwrap();
        request
            .headers_mut()
            .insert("Authorization", format!("Token {key}").parse().unwrap());
        let mut pcm = crate::recognition::synthetic_speech("smoke-speech.wav");
        let second = pcm.clone();
        pcm.extend(vec![0; 16000]);
        pcm.extend(second);
        pcm.extend(vec![0; 32000]);
        let force_finalize = std::env::var_os("DEEPGRAM_TEST_FORCE_FINALIZE").is_some();
        let started = std::time::Instant::now();
        let result=tokio::time::timeout(Duration::from_secs(30),async {
            let (mut ws,_)=connect_async(request).await.unwrap();
            let mut tick=tokio::time::interval(Duration::from_millis(40));
            let mut offset=0; let mut closed=false; let mut transcript=String::new();
            let mut last_finalize=tokio::time::Instant::now();
            let mut finalizes=0; let mut early_final=false;
            loop {
                tokio::select! {
                    _=tick.tick(), if !closed => {
                        if offset<pcm.len() {
                            let end=(offset+1280).min(pcm.len());
                            ws.send(Message::Binary(pcm[offset..end].to_vec().into())).await.unwrap();
                            offset=end;
                            if force_finalize && finalize_due(last_finalize.elapsed(), true, false) {
                                ws.send(Message::Text(r#"{"type":"Finalize"}"#.into())).await.unwrap();
                                last_finalize=tokio::time::Instant::now(); finalizes+=1;
                            }
                        } else {
                            ws.send(Message::Text(r#"{"type":"CloseStream"}"#.into())).await.unwrap(); closed=true;
                        }
                    }
                    response=ws.next()=> {
                        match response {
                            Some(Ok(Message::Text(text))) => {
                                if let Ok(Response::Results{channel,is_final:true,..})=serde_json::from_str(&text) {
                                    if let Some(a)=channel.alternatives.first() {
                                        if !a.transcript.is_empty() && !closed { early_final=true; }
                                        transcript.push_str(&a.transcript); transcript.push(' ');
                                    }
                                }
                            }
                            Some(Ok(Message::Close(_)))|None=>break,
                            Some(Err(e))=>panic!("Deepgram smoke failed: {e}"),
                            _=>{}
                        }
                    }
                }
            }
            if force_finalize { assert!(finalizes > 0 && early_final, "Finalize must work without closing the stream"); }
            transcript
        }).await.expect("Deepgram smoke timeout");
        assert!(
            result.to_ascii_lowercase().matches("experience").count() >= 2,
            "Unexpected synthetic transcript: {result}"
        );
        println!(
            "Deepgram synthetic speech: {} ms; transcript: {}",
            started.elapsed().as_millis(),
            result.trim()
        );
    }
}
