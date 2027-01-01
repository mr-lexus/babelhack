# Architectuur van Babel Hack

[← Documentatie](README.md)

Binnen Tauri 2 beheert de Rust-code één sessie tegelijk. Het hoofdvenster en het ondertitelvenster ontvangen de sessiestatus via getypeerde berichten. Beide gebruiken React 18, TypeScript en Vite.

Elke sessie gebruikt twee profielen. Deepgram en Vosk sturen doorlopend tekst. Whisper en Audio Transcriptions verwerken fragmenten. De app start de gekozen lokale programma’s voordat de audio-opname begint.

```text
WASAPI / CoreAudio Process Tap / PulseAudio monitor
  → PCM (mono, 16 kHz, 50 × 40 ms) → Deepgram | Vosk | Whisper | Audio Transcriptions
  → TranscriptReconciler → FIFO (32) + watch (1)
  → Chat Completions (SSE | JSON) → Runtime
  → session-state / history-changed → React
```

| Broncode | Aandachtspunten |
| --- | --- |
| [audio.rs](../../src-tauri/src/audio.rs) · [macos_tap.rs](../../src-tauri/src/macos_tap.rs) · [platform.rs](../../src-tauri/src/platform.rs) | De opname volgt de ID van de gekozen uitgang. Linux gebruikt de bijbehorende monitor van PulseAudio of PipeWire. Op macOS vangt CoreAudio ook bij een headset met microfoon alleen het afgespeelde geluid op. Bij een ontbrekende uitgang verschijnt een foutmelding. |
| [recognition.rs](../../src-tauri/src/recognition.rs) · [dg.rs](../../src-tauri/src/dg.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) | De client krijgt 15 s om verbinding te maken met Deepgram en 2 s om te verzenden. Na 3 s inactiviteit stuurt hij `KeepAlive`. Bij tijdelijke fouten wacht hij 2–16 s. De achtste fout op rij stopt de herkenning. Verloren geluid is niet te herstellen. |
| [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) | Er loopt één aanvraag tegelijk. Maximaal 32 bevestigde passages wachten op volgorde. Alleen het nieuwste concept blijft bewaard. Een volle wachtrij stopt de herkenning en markeert de brontekst. Begin na 10.000 passages een nieuwe sessie. |
| [runtime.rs](../../src-tauri/src/runtime.rs) · [session-store.ts](../../src/session-store.ts) · [Overlay.tsx](../../src/Overlay.tsx) | Elk venster abonneert zich op gebeurtenissen vóór het de status opvraagt en negeert oudere versies. Het hoofdvenster controleert de status elke 600 ms en het ondertitelvenster elke 2 s om gemiste updates op te halen. Met vaste ID’s en gedeelde verwijzingen kan React ongewijzigde regels overslaan. |

## Sessiebeheer en opslag

`AppState` bevat de actieve `Session` en de gedeelde `Runtime`. Pauzeren geeft het apparaat vrij terwijl lopende vertalingen kunnen worden voltooid. Hervatten opent dezelfde uitgang. Stoppen geeft de uitgang vrij en verstuurt `CloseStream` (Deepgram). Herkenning en vertaling krijgen samen 8 s. Daarna worden de resterende taken geannuleerd en onvolledige vermeldingen gemarkeerd.

De app schrijft instellingen en geschiedenis naar een tijdelijk bestand, synchroniseert het en wijzigt de naam. Zonder `config.json` gelden de standaardwaarden. Een leesfout voorkomt dat een sessie start of het profiel wordt overschreven. Elke oude sleutel blijft staan tot de overdracht naar de systeemkluis slaagt. `sessions/<id>.json` is onversleuteld. De demo en niet-opgeslagen sessies blijven in het geheugen. Er komt geen audio op de schijf.

[providers.rs](../../src-tauri/src/providers.rs) · [engines.rs](../../src-tauri/src/engines.rs) · [model_files.rs](../../src-tauri/src/model_files.rs) · [Connection.tsx](../../src/Connection.tsx) · [ModelPicker.tsx](../../src/ModelPicker.tsx)

[lib.rs](../../src-tauri/src/lib.rs) · [history.rs](../../src-tauri/src/history.rs) · [config.rs](../../src-tauri/src/config.rs) · [secure.rs](../../src-tauri/src/secure.rs) · [metrics.rs](../../src-tauri/src/metrics.rs)

[api.ts](../../src/api.ts) · [App.tsx](../../src/App.tsx) · [Settings.tsx](../../src/Settings.tsx) · [hooks.ts](../../src/hooks.ts) · [Transcript.tsx](../../src/Transcript.tsx) · [export.ts](../../src/export.ts)

[Hoe liveondertitels ontstaan](LIVE_TRANSLATION.md) · [Systeemvak](TRAY.md)

---

[Русский](../ru/ARCHITECTURE.md) · [English](../en/ARCHITECTURE.md) · [Українська](../uk/ARCHITECTURE.md) · [Deutsch](../de/ARCHITECTURE.md) · [Français](../fr/ARCHITECTURE.md) · [Español](../es/ARCHITECTURE.md) · [Português](../pt/ARCHITECTURE.md) · [Italiano](../it/ARCHITECTURE.md) · **Nederlands** · [Polski](../pl/ARCHITECTURE.md) · [Română](../ro/ARCHITECTURE.md) · [日本語](../ja/ARCHITECTURE.md) · [한국어](../ko/ARCHITECTURE.md) · [中文](../zh/ARCHITECTURE.md)
