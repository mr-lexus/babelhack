# How live captions settle

[← Documentation](README.md)

Deepgram and Vosk can send interim text during speech. Vosk updates `partial` until it returns `text`. Whisper and Audio Transcriptions process a segment after about 480 ms of silence, at a 10-second limit or on stop. Translation waits for recognized text. Latency depends on model, hardware and network.

**Deepgram** · `is_final` confirms a speech fragment. `speech_final` and `UtteranceEnd` alone cannot close a sentence. A new independent phrase or 650 ms without text confirms a likely sentence ending. Otherwise the wait is 1,800 ms. An open interim blocks the timer. Abbreviations and long pauses can still mislead this heuristic.

At 72 words or 600 characters the next check closes the phrase at a confirmed packet boundary. On disconnect, the confirmed part goes to translation and the uncertain tail gets a separate warning.

Drafts start at 3 words or 16 characters, at least 750 ms apart. The selected translator gets the phrase, previous context, glossary and any applicable draft. A correction cancels obsolete work. A matching final can reuse the draft. In SSE mode, updates show whole words about every 80 ms, holding back two words or four CJK characters. Rewritten openings wait until completion.

In JSON mode each request returns its entire translation at once. Streaming recognition can still trigger draft requests. Connection checks allow extra time to warm up a model. Live requests have shorter deadlines.

Drafts get 5 s. Final attempts get 10 s each, with one retry after 250 ms for timeouts, network errors or HTTP 5xx. Empty responses and streams missing `finish_reason: "stop"` fail. The original stays in order with an error marker. The next success clears the translation warning.

[stream.rs](../../src-tauri/src/recognition/stream.rs) · [segments.rs](../../src-tauri/src/recognition/segments.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) · [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) · [runtime.rs](../../src-tauri/src/runtime.rs)

## Verification

Run `npm run test:rust` for offline regressions and `npm test` for overlay rendering and scrolling. The optional Windows test below sends synthetic speech to Deepgram and text to OpenAI using stored keys. **Both APIs may charge you.** Inspect `artifacts/coherent-audio-replay.json` for skipped or repeated words.

```powershell
powershell -NoProfile -File scripts/generate-smoke-audio.ps1 -Coherent
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib live_coherent_audio_pipeline -- --ignored --nocapture
```

In an earlier text-only run of `live_coherent_sentence_replay`, five fragments produced a draft at 1,110 ms and one complete sentence at 11,934 ms. A separate audio run turned four confirmed packets into two sentences in 18.56 s, including playback time. Actual latency varies.

## Further reading

[Deepgram](https://developers.deepgram.com/docs/understand-endpointing-interim-results) · [Google Translate](https://research.google/blog/stabilizing-live-speech-translation-in-google-translate/) · [Amazon Transcribe](https://docs.aws.amazon.com/transcribe/latest/dg/streaming-partial-results.html) · [Azure Speech](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/captioning-concepts)

---

[Русский](../ru/LIVE_TRANSLATION.md) · **English** · [Українська](../uk/LIVE_TRANSLATION.md) · [Deutsch](../de/LIVE_TRANSLATION.md) · [Français](../fr/LIVE_TRANSLATION.md) · [Español](../es/LIVE_TRANSLATION.md) · [Português](../pt/LIVE_TRANSLATION.md) · [Italiano](../it/LIVE_TRANSLATION.md) · [Nederlands](../nl/LIVE_TRANSLATION.md) · [Polski](../pl/LIVE_TRANSLATION.md) · [Română](../ro/LIVE_TRANSLATION.md) · [日本語](../ja/LIVE_TRANSLATION.md) · [한국어](../ko/LIVE_TRANSLATION.md) · [中文](../zh/LIVE_TRANSLATION.md)
