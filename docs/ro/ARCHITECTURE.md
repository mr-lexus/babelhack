# Arhitectura Babel Hack

[← Documentație](README.md)

În Tauri 2, codul Rust gestionează câte o sesiune. Fereastra principală și cea de subtitrări primesc starea sesiunii prin mesaje cu tipuri definite. Ambele folosesc React 18, TypeScript și Vite.

Fiecare sesiune folosește două profiluri. Deepgram și Vosk trimit text în timp real. Whisper și Audio Transcriptions procesează fragmente. Aplicația pornește motoarele locale alese înainte de captarea sunetului.

```text
WASAPI / CoreAudio Process Tap / PulseAudio monitor
  → PCM (mono, 16 kHz, 50 × 40 ms) → Deepgram | Vosk | Whisper | Audio Transcriptions
  → TranscriptReconciler → FIFO (32) + watch (1)
  → Chat Completions (SSE | JSON) → Runtime
  → session-state / history-changed → React
```

| Cod | Ce trebuie verificat |
| --- | --- |
| [audio.rs](../../src-tauri/src/audio.rs) · [macos_tap.rs](../../src-tauri/src/macos_tap.rs) · [platform.rs](../../src-tauri/src/platform.rs) | Captura folosește ID-ul ieșirii selectate. Linux utilizează monitorul PulseAudio sau PipeWire al ieșirii. În macOS, CoreAudio captează doar redarea, chiar și la căști cu microfon. Lipsa ieșirii generează o eroare. |
| [recognition.rs](../../src-tauri/src/recognition.rs) · [dg.rs](../../src-tauri/src/dg.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) | Clientul are 15 s pentru conectarea la Deepgram și 2 s pentru trimiterea unui mesaj. După 3 s de inactivitate trimite `KeepAlive`. La erori temporare așteaptă 2–16 s. A opta eroare consecutivă oprește recunoașterea. Sunetul pierdut nu poate fi recuperat. |
| [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) | Se procesează câte o cerere. Până la 32 de pasaje confirmate așteaptă în ordine. Se păstrează doar ultima versiune provizorie. O coadă plină oprește recunoașterea și marchează originalul. După 10.000 de pasaje, începeți o sesiune nouă. |
| [runtime.rs](../../src-tauri/src/runtime.rs) · [session-store.ts](../../src/session-store.ts) · [Overlay.tsx](../../src/Overlay.tsx) | Fiecare fereastră se abonează la evenimente înainte de a cere starea și respinge versiunile vechi. Verificarea la fiecare 600 ms în fereastra principală și la 2 s în subtitrări recuperează actualizările pierdute. ID-urile stabile și referințele comune permit React să ignore rândurile neschimbate. |

## Ciclul de viață al sesiunii și stocarea

`AppState` păstrează sesiunea `Session` activă și instanța comună `Runtime`. Pauza eliberează dispozitivul și permite finalizarea traducerilor în așteptare. Reluarea redeschide aceeași ieșire. Oprirea eliberează dispozitivul și trimite `CloseStream` (Deepgram). Recunoașterea și traducerea au în total 8 s. Sarcinile rămase sunt anulate, iar înregistrările incomplete sunt marcate.

Aplicația scrie setările și istoricul într-un fișier temporar, îl sincronizează și îl redenumește. Dacă lipsește `config.json`, folosește valorile implicite. O eroare de citire blochează pornirea sesiunii și suprascrierea profilului. Fiecare cheie veche rămâne până la transferul reușit în seiful sistemului. `sessions/<id>.json` este necriptat. Demonstrația și sesiunile nesalvate rămân în memorie. Sunetul nu se scrie pe disc.

[providers.rs](../../src-tauri/src/providers.rs) · [engines.rs](../../src-tauri/src/engines.rs) · [model_files.rs](../../src-tauri/src/model_files.rs) · [Connection.tsx](../../src/Connection.tsx) · [ModelPicker.tsx](../../src/ModelPicker.tsx)

[lib.rs](../../src-tauri/src/lib.rs) · [history.rs](../../src-tauri/src/history.rs) · [config.rs](../../src-tauri/src/config.rs) · [secure.rs](../../src-tauri/src/secure.rs) · [metrics.rs](../../src-tauri/src/metrics.rs)

[api.ts](../../src/api.ts) · [App.tsx](../../src/App.tsx) · [Settings.tsx](../../src/Settings.tsx) · [hooks.ts](../../src/hooks.ts) · [Transcript.tsx](../../src/Transcript.tsx) · [export.ts](../../src/export.ts)

[Cum se formează subtitrările în direct](LIVE_TRANSLATION.md) · [Zona de notificare](TRAY.md)

---

[Русский](../ru/ARCHITECTURE.md) · [English](../en/ARCHITECTURE.md) · [Українська](../uk/ARCHITECTURE.md) · [Deutsch](../de/ARCHITECTURE.md) · [Français](../fr/ARCHITECTURE.md) · [Español](../es/ARCHITECTURE.md) · [Português](../pt/ARCHITECTURE.md) · [Italiano](../it/ARCHITECTURE.md) · [Nederlands](../nl/ARCHITECTURE.md) · [Polski](../pl/ARCHITECTURE.md) · **Română** · [日本語](../ja/ARCHITECTURE.md) · [한국어](../ko/ARCHITECTURE.md) · [中文](../zh/ARCHITECTURE.md)
