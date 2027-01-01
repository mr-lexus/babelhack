# Babel Hack architecture

[← Documentation](README.md)

Tauri 2 runs one session in Rust. The main window and the caption overlay share its state through typed messages. Both use React 18, TypeScript and Vite.

```text
WASAPI / CoreAudio Process Tap / PulseAudio monitor
  → PCM (mono, 16 kHz, 50 × 40 ms) → Deepgram | Vosk | Whisper | Audio Transcriptions
  → TranscriptReconciler → FIFO (32) + watch (1)
  → Chat Completions (SSE | JSON) → Runtime
  → session-state / history-changed → React
```

Each session gets two profiles. A profile identifies the protocol, full endpoint URL, authentication, model and response mode. Legacy settings populate Deepgram and OpenAI profiles with the previous model names. Keys stay in the OS credential store. Connection changes apply to the next session.

The app stores the interface language in `config.json` as `ui_language`, independently of the speech and translation languages. Both windows and the tray menu switch languages on save. [React](../../src/i18n.ts) and [Rust](../../src-tauri/src/i18n.rs) use the same [dictionaries](../../src/locales).

[Streaming adapters](../../src-tauri/src/recognition/stream.rs) handle provisional and confirmed results. [Segment recognition](../../src-tauri/src/recognition/segments.rs) sends WAV to a server or PCM to local Whisper. Both paths feed a common phrase queue. The Chat Completions client reads an SSE event stream or a single JSON response.

For managed profiles, the app starts local processes before capturing audio. Whisper reads PCM from standard input. For translation the app starts llama-server on `127.0.0.1` with a random port and a temporary key. It resolves the model file from the local registry.

| Source | What to check |
| --- | --- |
| [audio.rs](../../src-tauri/src/audio.rs) · [macos_tap.rs](../../src-tauri/src/macos_tap.rs) · [platform.rs](../../src-tauri/src/platform.rs) | Capture follows the selected output ID. Linux uses its PulseAudio or PipeWire monitor. The macOS tap captures playback even on a headset with a microphone. A missing output raises an error. |
| [recognition.rs](../../src-tauri/src/recognition.rs) · [dg.rs](../../src-tauri/src/dg.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) | Deepgram has 15 s to connect and 2 s to send. After 3 s of inactivity the client sends `KeepAlive`. Transient failures trigger a 2–16 s backoff. The eighth consecutive failure ends recognition. Lost audio cannot be recovered. |
| [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) | One request runs at a time. Up to 32 confirmed phrases wait in order. Only the newest draft is retained. A full queue stops recognition and flags the original. Start another session after 10,000 phrases. |
| [runtime.rs](../../src-tauri/src/runtime.rs) · [session-store.ts](../../src/session-store.ts) · [Overlay.tsx](../../src/Overlay.tsx) | Each window subscribes before fetching a snapshot and rejects stale versions. Refreshes every 600 ms (main) and 2 s (overlay) recover missed events. Stable caption IDs and shared references let React skip unchanged lines. |

## Session lifecycle and storage

`AppState` owns the active `Session` and a shared `Runtime`. Pause releases the device while queued translations may finish. Resume reopens the same output. Stop releases capture and requests `CloseStream` (Deepgram). Recognition and translation share an 8 s deadline. Remaining tasks are cancelled and incomplete entries marked.

Settings and history use a temporary file, sync and rename. If `config.json` is missing, the app uses defaults. An unreadable file prevents a session from starting and protects the profile from overwrites. Each legacy key stays until migration to the OS store succeeds. `sessions/<id>.json` is unencrypted. Demo and unsaved sessions stay in memory. Audio never goes to disk.

[providers.rs](../../src-tauri/src/providers.rs) · [engines.rs](../../src-tauri/src/engines.rs) · [model_files.rs](../../src-tauri/src/model_files.rs) · [Connection.tsx](../../src/Connection.tsx) · [ModelPicker.tsx](../../src/ModelPicker.tsx)

[lib.rs](../../src-tauri/src/lib.rs) · [history.rs](../../src-tauri/src/history.rs) · [config.rs](../../src-tauri/src/config.rs) · [secure.rs](../../src-tauri/src/secure.rs) · [metrics.rs](../../src-tauri/src/metrics.rs)

[api.ts](../../src/api.ts) · [App.tsx](../../src/App.tsx) · [Settings.tsx](../../src/Settings.tsx) · [hooks.ts](../../src/hooks.ts) · [Transcript.tsx](../../src/Transcript.tsx) · [export.ts](../../src/export.ts)

[How live captions settle](LIVE_TRANSLATION.md) · [System tray](TRAY.md)

---

[Русский](../ru/ARCHITECTURE.md) · **English** · [Українська](../uk/ARCHITECTURE.md) · [Deutsch](../de/ARCHITECTURE.md) · [Français](../fr/ARCHITECTURE.md) · [Español](../es/ARCHITECTURE.md) · [Português](../pt/ARCHITECTURE.md) · [Italiano](../it/ARCHITECTURE.md) · [Nederlands](../nl/ARCHITECTURE.md) · [Polski](../pl/ARCHITECTURE.md) · [Română](../ro/ARCHITECTURE.md) · [日本語](../ja/ARCHITECTURE.md) · [한국어](../ko/ARCHITECTURE.md) · [中文](../zh/ARCHITECTURE.md)
