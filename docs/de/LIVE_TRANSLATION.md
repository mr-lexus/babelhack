# Wie Live-Untertitel entstehen

[← Dokumentation](README.md)

Die Verarbeitung beginnt nach etwa 480 ms Stille oder nach 10 s fortlaufender Sprache. SSE liefert den Text in Teilen, JSON als vollständige Antwort. Dauert die Verarbeitung des zweisekündigen Tests länger als zwei Sekunden, versuchen Sie ein kleineres Modell.

**Deepgram** · `is_final` bestätigt ein Sprachfragment. `speech_final` und `UtteranceEnd` allein schließen keinen Satz ab. Eine neue eigenständige Aussage oder 650 ms ohne Text bestätigen ein wahrscheinliches Satzende. Sonst beträgt die Wartezeit 1.800 ms. Ein offenes Zwischenergebnis blockiert den Timer. Abkürzungen und lange Pausen können die Heuristik täuschen.

Ab 72 Wörtern oder 600 Zeichen endet die Passage an einer bestätigten Paketgrenze. Bei Verbindungsabbruch wird der bestätigte Teil übersetzt und der unsichere Rest separat markiert.

**SSE** · Entwürfe beginnen ab 3 Wörtern oder 16 Zeichen im Abstand von mindestens 750 ms. Der Übersetzungsdienst erhält die Passage, den vorigen Kontext, das Glossar und gegebenenfalls den Entwurf. Korrekturen stoppen überholte Anfragen. Ein passender Entwurf kann als Endergebnis dienen. Ganze Wörter erscheinen etwa alle 80 ms. Die letzten zwei Wörter oder vier CJK-Zeichen bleiben zunächst verborgen. Ein geänderter Anfang erscheint erst mit der vollständigen Antwort.

Entwürfe haben 5 s, endgültige Übersetzungen 10 s pro Versuch. Bei Zeitüberschreitung, Netzwerkfehler oder HTTP 5xx folgt für die endgültige Übersetzung nach 250 ms ein weiterer Versuch. Leere Antworten und Streams ohne `finish_reason: "stop"` gelten als Fehler. Das markierte Original bleibt an seiner Stelle. Die nächste erfolgreiche Übersetzung hebt die Warnung auf.

[stream.rs](../../src-tauri/src/recognition/stream.rs) · [segments.rs](../../src-tauri/src/recognition/segments.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) · [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) · [runtime.rs](../../src-tauri/src/runtime.rs)

## Prüfung

`npm run test:rust` prüft die Logik offline, `npm test` die Darstellung und das Scrollen. Der optionale Windows-Test sendet synthetische Sprache an Deepgram und Text an OpenAI mit den gespeicherten Schlüsseln. **Beide Dienste können Kosten verursachen.** Prüfen Sie `artifacts/coherent-audio-replay.json` auf ausgelassene und doppelte Wörter.

```powershell
powershell -NoProfile -File scripts/generate-smoke-audio.ps1 -Coherent
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib live_coherent_audio_pipeline -- --ignored --nocapture
```

In einem früheren Texttest mit `live_coherent_sentence_replay` entstand aus fünf Fragmenten nach 1.110 ms ein Entwurf und nach 11.934 ms ein vollständiger Satz. Im separaten Audiotest ergaben vier bestätigte Pakete zwei Sätze in 18,56 s einschließlich Wiedergabe. Die tatsächliche Latenz variiert.

## Weiterführende Informationen

[Deepgram](https://developers.deepgram.com/docs/understand-endpointing-interim-results) · [Google Translate](https://research.google/blog/stabilizing-live-speech-translation-in-google-translate/) · [Amazon Transcribe](https://docs.aws.amazon.com/transcribe/latest/dg/streaming-partial-results.html) · [Azure Speech](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/captioning-concepts)

---

[Русский](../ru/LIVE_TRANSLATION.md) · [English](../en/LIVE_TRANSLATION.md) · [Українська](../uk/LIVE_TRANSLATION.md) · **Deutsch** · [Français](../fr/LIVE_TRANSLATION.md) · [Español](../es/LIVE_TRANSLATION.md) · [Português](../pt/LIVE_TRANSLATION.md) · [Italiano](../it/LIVE_TRANSLATION.md) · [Nederlands](../nl/LIVE_TRANSLATION.md) · [Polski](../pl/LIVE_TRANSLATION.md) · [Română](../ro/LIVE_TRANSLATION.md) · [日本語](../ja/LIVE_TRANSLATION.md) · [한국어](../ko/LIVE_TRANSLATION.md) · [中文](../zh/LIVE_TRANSLATION.md)
