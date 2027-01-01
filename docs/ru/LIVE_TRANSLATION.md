# Как формируются субтитры

[← Документация](README.md)

Deepgram и Vosk могут отдавать предварительный текст во время речи. Vosk уточняет `partial` до получения `text`. Whisper и Audio Transcriptions обрабатывают фрагмент после паузы около 480 мс, при достижении 10 секунд или при остановке. Перевод ждёт распознанный текст. Скорость зависит от модели, оборудования и сети.

**Deepgram** · `is_final` подтверждает фрагмент речи. Одних `speech_final` и `UtteranceEnd` недостаточно для завершения предложения. Предполагаемую границу подтверждает новая самостоятельная фраза либо 650 мс без текста. В остальных случаях ожидание составляет 1800 мс. Пока распознаватель уточняет продолжение, таймер не срабатывает. Эвристика может ошибаться на сокращениях и долгих паузах.

При достижении 72 слов или 600 символов фраза закрывается на границе подтверждённого пакета. При разрыве связи подтверждённая часть уходит в перевод, а незавершённое продолжение получает отдельное предупреждение.

Черновой перевод начинается с 3 слов или 16 символов. Между запросами проходит не менее 750 мс. Выбранный переводчик получает фразу, предыдущий контекст, словарь и подходящий черновик. Исправление отменяет устаревший запрос. При совпадении финал использует черновик. В режиме SSE целые слова появляются примерно каждые 80 мс, кроме последних двух слов или четырёх символов CJK. Переписанное начало видно только после завершения ответа.

В режиме JSON один запрос даёт весь ответ сразу. Это не отключает запросы для черновиков при потоковом распознавании. Таймер подключения при проверке допускает прогрев модели. Во время разговора бюджет короче.

На черновик отведено 5 с, на каждую попытку финала 10 с. При таймауте, сетевом сбое или HTTP 5xx финал повторяется один раз через 250 мс. Пустой ответ и поток без `finish_reason: "stop"` считаются ошибкой. Оригинал остаётся на своём месте с пометкой. Следующий успешный перевод снимает предупреждение.

[stream.rs](../../src-tauri/src/recognition/stream.rs) · [segments.rs](../../src-tauri/src/recognition/segments.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) · [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) · [runtime.rs](../../src-tauri/src/runtime.rs)

## Проверка

`npm run test:rust` проверяет логику без сети, `npm test` проверяет отрисовку и прокрутку субтитров. Дополнительный тест Windows отправляет синтетическую речь в Deepgram, а текст в OpenAI с сохранёнными ключами. **Оба сервиса могут списать средства.** Проверьте `artifacts/coherent-audio-replay.json` на пропуски и повторы слов.

```powershell
powershell -NoProfile -File scripts/generate-smoke-audio.ps1 -Coherent
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib live_coherent_audio_pipeline -- --ignored --nocapture
```

В первом текстовом прогоне `live_coherent_sentence_replay` из пяти фрагментов получился один перевод. Черновик появился через 1110 мс, готовое предложение через 11 934 мс. В отдельном аудиотесте из четырёх подтверждённых пакетов получились два предложения за 18,56 с с учётом воспроизведения. Фактическая задержка может отличаться.

## Дополнительные материалы

[Deepgram](https://developers.deepgram.com/docs/understand-endpointing-interim-results) · [Google Translate](https://research.google/blog/stabilizing-live-speech-translation-in-google-translate/) · [Amazon Transcribe](https://docs.aws.amazon.com/transcribe/latest/dg/streaming-partial-results.html) · [Azure Speech](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/captioning-concepts)

---

**Русский** · [English](../en/LIVE_TRANSLATION.md) · [Українська](../uk/LIVE_TRANSLATION.md) · [Deutsch](../de/LIVE_TRANSLATION.md) · [Français](../fr/LIVE_TRANSLATION.md) · [Español](../es/LIVE_TRANSLATION.md) · [Português](../pt/LIVE_TRANSLATION.md) · [Italiano](../it/LIVE_TRANSLATION.md) · [Nederlands](../nl/LIVE_TRANSLATION.md) · [Polski](../pl/LIVE_TRANSLATION.md) · [Română](../ro/LIVE_TRANSLATION.md) · [日本語](../ja/LIVE_TRANSLATION.md) · [한국어](../ko/LIVE_TRANSLATION.md) · [中文](../zh/LIVE_TRANSLATION.md)
