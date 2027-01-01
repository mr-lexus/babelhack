use super::Output;
use crate::{
    dg,
    providers::{Connection, Protocol},
    transcript::{SourceSnapshot, TranscriptReconciler},
};
use anyhow::{anyhow, bail, Context};
use futures_util::{SinkExt, StreamExt};
use serde::Deserialize;
use std::time::Duration;
use tokio::{
    net::TcpStream,
    sync::{mpsc, watch},
    time::{timeout, Instant},
};
use tokio_tungstenite::{
    connect_async_with_config,
    tungstenite::{
        client::IntoClientRequest, http::HeaderName, protocol::WebSocketConfig, Error, Message,
    },
    MaybeTlsStream, WebSocketStream,
};

type Socket = WebSocketStream<MaybeTlsStream<TcpStream>>;

// Vosk compares these two strings literally, including the spaces around ':'.
const VOSK_EOF: &str = r#"{"eof" : 1}"#;
const VOSK_RESET: &str = r#"{"reset" : 1}"#;

#[derive(Deserialize)]
#[serde(untagged)]
enum Vosk {
    Final { text: String },
    Draft { partial: String },
}

fn decode(
    protocol: Protocol,
    text: &str,
    reconciler: &mut TranscriptReconciler,
) -> anyhow::Result<Option<SourceSnapshot>> {
    if protocol == Protocol::Deepgram {
        return dg::decode(text, reconciler);
    }
    let response: Vosk = serde_json::from_str(text).context("Некорректный ответ Vosk")?;
    Ok(match response {
        Vosk::Final { text } => reconciler.complete_utterance(&text),
        Vosk::Draft { partial } if partial.trim().is_empty() => {
            reconciler.take_interim();
            None
        }
        Vosk::Draft { partial } => reconciler.update(&partial, false, false),
    })
}

fn finish_message(protocol: Protocol, stopping: bool) -> Message {
    let text = match (protocol, stopping) {
        (Protocol::Vosk, true) => VOSK_EOF,
        (Protocol::Vosk, false) => VOSK_RESET,
        (_, true) => r#"{"type":"CloseStream"}"#,
        (_, false) => r#"{"type":"Finalize"}"#,
    };
    Message::Text(text.into())
}

async fn send(socket: &mut Socket, message: Message) -> anyhow::Result<()> {
    timeout(Duration::from_secs(2), socket.send(message))
        .await
        .context("Таймаут отправки звука")?
        .context("Не удалось отправить звук")
}

async fn connect(connection: &Connection, language: &str) -> anyhow::Result<Socket> {
    let profile = &connection.profile;
    let url = if profile.protocol == Protocol::Deepgram {
        dg::stream_url(&profile.endpoint, &profile.model, language)?
    } else {
        profile.endpoint.clone()
    };
    let mut request = url
        .into_client_request()
        .context("Некорректный адрес WebSocket")?;
    if let Some((name, value)) = connection.auth_header() {
        let name = HeaderName::from_bytes(name.as_bytes()).context("Неверное имя заголовка")?;
        let mut value = tokio_tungstenite::tungstenite::http::HeaderValue::from_str(&value)
            .context("Некорректный формат ключа")?;
        value.set_sensitive(true);
        request.headers_mut().insert(name, value);
    }
    let config = WebSocketConfig::default().max_message_size(Some(1_048_576));
    let (mut socket, _) = timeout(
        Duration::from_secs(15),
        connect_async_with_config(request, Some(config), true),
    )
    .await
    .context("Таймаут подключения к распознаванию")?
    .map_err(|error| {
        let message = if let Error::Http(response) = &error {
            format!("Подключение отклонено, HTTP {}", response.status().as_u16())
        } else {
            "Не удалось подключиться к распознаванию".to_owned()
        };
        anyhow!(error).context(message)
    })?;
    if profile.protocol == Protocol::Vosk {
        send(
            &mut socket,
            Message::Text(r#"{"config":{"sample_rate":16000,"max_alternatives":0}}"#.into()),
        )
        .await?;
    }
    Ok(socket)
}

pub(super) async fn probe(connection: &Connection, pcm: &[u8]) -> anyhow::Result<()> {
    let protocol = connection.profile.protocol;
    let mut socket = connect(connection, "en").await?;
    send(&mut socket, Message::Binary(pcm.to_vec().into())).await?;
    send(&mut socket, finish_message(protocol, true)).await?;
    while let Some(frame) = socket.next().await {
        match frame.context("Не удалось прочитать результат проверки")?
        {
            Message::Text(text) => {
                if protocol == Protocol::Vosk {
                    if let Vosk::Final { .. } =
                        serde_json::from_str(&text).context("Некорректный ответ Vosk")?
                    {
                        return Ok(());
                    }
                } else if dg::probe_response(&text)? {
                    return Ok(());
                }
            }
            Message::Close(_) => break,
            _ => {}
        }
    }
    bail!("Сервер закрыл соединение без результата распознавания")
}

fn transient(error: &anyhow::Error) -> bool {
    if let Some(error) = error.downcast_ref::<Error>() {
        return match error {
            Error::Http(response) => {
                response.status().is_server_error() || response.status().as_u16() == 429
            }
            Error::Io(_) | Error::ConnectionClosed | Error::Protocol(_) => true,
            _ => false,
        };
    }
    error.is::<tokio::time::error::Elapsed>()
}

pub(super) async fn run(
    connection: &Connection,
    mut audio: mpsc::Receiver<Vec<u8>>,
    output: &Output<'_>,
    mut stop: watch::Receiver<bool>,
) -> anyhow::Result<()> {
    let mut failures = 0u32;
    loop {
        let since = Instant::now();
        let result = session(connection, &mut audio, output, &mut stop).await;
        if *stop.borrow() {
            return result;
        }
        let Err(error) = result else { return Ok(()) };
        if since.elapsed() > Duration::from_secs(60) {
            failures = 0;
        }
        failures += 1;
        if failures >= 8 || !transient(&error) {
            return Err(error);
        }
        let delay = 1u64 << failures.min(4);
        output.rt.status("reconnecting", Some(format!("Соединение потеряно. Повтор через {delay} с. Звук за время разрыва не восстанавливается.")));
        while audio.try_recv().is_ok() {}
        tokio::select! {
            _ = tokio::time::sleep(Duration::from_secs(delay)) => {}
            _ = stop.changed() => return Ok(()),
        }
        while audio.try_recv().is_ok() {}
    }
}

async fn session(
    connection: &Connection,
    audio: &mut mpsc::Receiver<Vec<u8>>,
    output: &Output<'_>,
    stop: &mut watch::Receiver<bool>,
) -> anyhow::Result<()> {
    let protocol = connection.profile.protocol;
    let mut socket = tokio::select! {
        result = connect(connection, &output.rt.cfg.source_language) => result?,
        _ = stop.changed() => return Ok(()),
    };
    output.rt.status("listening", None);
    let mut reconciler = TranscriptReconciler::new();
    let mut last_send = Instant::now();
    let mut tick = tokio::time::interval(Duration::from_millis(100));
    let mut draining = false;
    let mut closing = None;
    let outcome = async {
        loop {
            tokio::select! {
                _ = stop.changed(), if !draining => {
                    // Finish any captured frames queued before stop.
                    audio.close();
                    draining = true;
                }
                frame = audio.recv(), if closing.is_none() => {
                    let message = match frame {
                        Some(bytes) if bytes.is_empty() => finish_message(protocol, false),
                        Some(bytes) => Message::Binary(bytes.into()),
                        None => {
                            closing = Some(Instant::now() + Duration::from_secs(2));
                            finish_message(protocol, true)
                        }
                    };
                    send(&mut socket, message).await?;
                    last_send = Instant::now();
                }
                response = socket.next() => {
                    match response {
                        Some(Ok(Message::Text(text))) => {
                            if let Some(snapshot) = decode(protocol, &text, &mut reconciler)? {
                                output.publish(snapshot, &reconciler, None)?;
                            } else if protocol == Protocol::Vosk && reconciler.preview().is_none()
                                && output.previews.borrow().is_some() {
                                output.previews.send_replace(None);
                                output.rt.update(|v| {
                                    v.source.clear();
                                    if v.provisional {
                                        v.current.clear();
                                        v.translation_source.clear();
                                        v.provisional = false;
                                    }
                                });
                            }
                        }
                        Some(Ok(Message::Close(_))) | None => {
                            return if closing.is_some() {
                                Ok(())
                            } else {
                                Err(anyhow!(Error::ConnectionClosed).context("Сервер закрыл соединение"))
                            };
                        }
                        Some(Err(error)) => return Err(anyhow!(error).context("Ошибка чтения WebSocket")),
                        Some(Ok(_)) => {}
                    }
                }
                _ = tick.tick() => {
                    if closing.is_some_and(|deadline| Instant::now() >= deadline) {
                        return Ok(());
                    }
                    if protocol == Protocol::Deepgram {
                        if closing.is_none() && last_send.elapsed() >= Duration::from_secs(3) {
                            send(&mut socket, Message::Text(r#"{"type":"KeepAlive"}"#.into())).await?;
                            last_send = Instant::now();
                        }
                        if let Some(snapshot) = reconciler.flush_due() {
                            output.publish(snapshot, &reconciler, None)?;
                        }
                    }
                }
            }
        }
    }.await;
    let _ = timeout(Duration::from_millis(500), socket.close(None)).await;
    output.finish(&mut reconciler)?;
    outcome
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::providers::{Auth, Profile};
    use tokio::net::TcpListener;

    fn vosk(endpoint: String) -> Connection {
        Connection::new(
            Profile {
                protocol: Protocol::Vosk,
                endpoint,
                auth: Auth::None,
                credential_ref: None,
                model: String::new(),
                ..Profile::deepgram()
            },
            None,
        )
        .unwrap()
    }

    #[test]
    fn vosk_drafts_are_replaced_and_only_final_text_is_committed() {
        let mut r = TranscriptReconciler::new();
        let draft = decode(Protocol::Vosk, r#"{"partial":"how do"}"#, &mut r)
            .unwrap()
            .unwrap();
        assert!(!draft.is_final);
        assert!(decode(Protocol::Vosk, r#"{"partial":"how do"}"#, &mut r)
            .unwrap()
            .is_none());
        let updated = decode(Protocol::Vosk, r#"{"partial":"how does"}"#, &mut r)
            .unwrap()
            .unwrap();
        assert_eq!(updated.current, "how does");
        let result = decode(Protocol::Vosk, r#"{"text":"how does it work"}"#, &mut r)
            .unwrap()
            .unwrap();
        assert!(result.is_final);
        assert_eq!(result.current, "how does it work");
        assert!(r.take_interim().is_none());
        assert!(r.flush().is_none());
        decode(Protocol::Vosk, r#"{"partial":"discard"}"#, &mut r).unwrap();
        decode(Protocol::Vosk, r#"{"partial":""}"#, &mut r).unwrap();
        assert!(r.preview().is_none());
        assert!(decode(Protocol::Vosk, r#"{"error":"private text"}"#, &mut r).is_err());
        assert_eq!(
            finish_message(Protocol::Vosk, false).to_text().unwrap(),
            r#"{"reset" : 1}"#
        );
    }

    #[tokio::test]
    async fn vosk_probe_configures_sample_rate_and_requests_the_final_result() {
        let listener = TcpListener::bind("127.0.0.1:0").await.unwrap();
        let connection = vosk(format!("ws://{}", listener.local_addr().unwrap()));
        let mock = tokio::spawn(async move {
            let (socket, _) = listener.accept().await.unwrap();
            let mut socket = tokio_tungstenite::accept_async(socket).await.unwrap();
            let config = socket.next().await.unwrap().unwrap();
            let config: serde_json::Value =
                serde_json::from_str(config.to_text().unwrap()).unwrap();
            assert_eq!(config["config"]["sample_rate"], 16_000);
            let audio = socket.next().await.unwrap().unwrap();
            assert!(audio.is_binary());
            assert_eq!(audio.len(), 64_000);
            let end = socket.next().await.unwrap().unwrap();
            assert_eq!(end.to_text().unwrap(), r#"{"eof" : 1}"#);
            socket
                .send(Message::Text(r#"{"partial":"test"}"#.into()))
                .await
                .unwrap();
            socket
                .send(Message::Text(r#"{"text":"test"}"#.into()))
                .await
                .unwrap();
        });
        crate::recognition::probe(&connection).await.unwrap();
        mock.await.unwrap();
    }

    #[tokio::test]
    #[ignore = "local English Vosk server on 127.0.0.1:2700, synthetic WAV only"]
    async fn local_vosk_synthetic_speech() {
        vosk_speech_fixture().await;
    }

    #[tokio::test]
    #[ignore = "local Vosk :2700 and llama-server :18181 on 127.0.0.1, synthetic WAV only"]
    async fn local_vosk_with_llama() {
        crate::recognition::verify_local_translation(vosk_speech_fixture().await).await;
    }

    async fn vosk_speech_fixture() -> String {
        let connection = vosk("ws://127.0.0.1:2700".into());
        let pcm = crate::recognition::synthetic_speech("smoke-speech.wav");
        let mut socket = connect(&connection, "en").await.unwrap();
        let mut reconciler = TranscriptReconciler::new();
        let mut drafts = 0;
        let mut words = String::new();
        timeout(Duration::from_secs(30), async {
            for frame in pcm
                .chunks(1280)
                .map(|bytes| Message::Binary(bytes.to_vec().into()))
                .chain([finish_message(Protocol::Vosk, true)])
            {
                send(&mut socket, frame).await.unwrap();
                let result = socket.next().await.unwrap().unwrap();
                if let Some(snapshot) =
                    decode(Protocol::Vosk, result.to_text().unwrap(), &mut reconciler).unwrap()
                {
                    if snapshot.is_final {
                        words.push_str(&snapshot.current);
                        words.push(' ');
                    } else {
                        drafts += 1;
                    }
                }
            }
        })
        .await
        .unwrap();
        assert!(drafts > 0);
        assert!(words.contains("experience"), "{words}");
        assert!(reconciler.preview().is_none());
        println!("Vosk drafts: {drafts}, final: {words}");
        words.trim().to_owned()
    }
}
