# Architettura di Babel Hack

[← Documentazione](README.md)

In Tauri 2 il codice Rust gestisce una sessione alla volta. La finestra principale e quella dei sottotitoli ricevono lo stato della sessione tramite messaggi tipizzati. Entrambe usano React 18, TypeScript e Vite.

Ogni sessione usa due profili. Deepgram e Vosk restituiscono testo in tempo reale. Whisper e Audio Transcriptions elaborano segmenti. L’app avvia i motori locali selezionati prima della cattura audio.

```text
WASAPI / CoreAudio Process Tap / PulseAudio monitor
  → PCM (mono, 16 kHz, 50 × 40 ms) → Deepgram | Vosk | Whisper | Audio Transcriptions
  → TranscriptReconciler → FIFO (32) + watch (1)
  → Chat Completions (SSE | JSON) → Runtime
  → session-state / history-changed → React
```

| Codice | Cosa verificare |
| --- | --- |
| [audio.rs](../../src-tauri/src/audio.rs) · [macos_tap.rs](../../src-tauri/src/macos_tap.rs) · [platform.rs](../../src-tauri/src/platform.rs) | L’acquisizione segue l’ID dell’uscita scelta. Linux usa il monitor PulseAudio o PipeWire associato. Su macOS, CoreAudio acquisisce solo la riproduzione anche con cuffie dotate di microfono. Se l’uscita manca, compare un errore. |
| [recognition.rs](../../src-tauri/src/recognition.rs) · [dg.rs](../../src-tauri/src/dg.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) | Il client ha 15 s per connettersi a Deepgram e 2 s per inviare un messaggio. Dopo 3 s di inattività invia `KeepAlive`. In caso di guasto temporaneo attende da 2 a 16 s. L’ottavo errore consecutivo interrompe il riconoscimento. L’audio perso non è recuperabile. |
| [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) | Si esegue una richiesta alla volta. Fino a 32 passaggi confermati attendono in ordine. Rimane solo l’ultima bozza. A coda piena il riconoscimento si ferma e l’originale viene contrassegnato. Dopo 10.000 passaggi avviare un’altra sessione. |
| [runtime.rs](../../src-tauri/src/runtime.rs) · [session-store.ts](../../src/session-store.ts) · [Overlay.tsx](../../src/Overlay.tsx) | Ogni finestra si iscrive agli eventi prima di leggere lo stato e scarta le versioni obsolete. La finestra principale verifica lo stato ogni 600 ms e quella dei sottotitoli ogni 2 s per recuperare gli aggiornamenti persi. ID stabili e riferimenti condivisi permettono a React di saltare le righe invariate. |

## Ciclo di vita della sessione e archiviazione

`AppState` contiene la `Session` attiva e il `Runtime` condiviso. La pausa libera il dispositivo e lascia terminare le traduzioni in coda. La ripresa riapre la stessa uscita. L’arresto libera il dispositivo e invia `CloseStream` (Deepgram). Riconoscimento e traduzione hanno 8 s in totale. Le attività rimanenti vengono annullate e le voci incomplete segnalate.

L’app scrive impostazioni e cronologia in un file temporaneo, lo sincronizza e lo rinomina. Se manca `config.json`, usa i valori predefiniti. Un errore di lettura impedisce di avviare una sessione e sovrascrivere il profilo. Ogni vecchia chiave rimane fino al trasferimento nell’archivio di sistema. `sessions/<id>.json` è in chiaro. La demo e le sessioni non salvate restano in memoria. L’audio non viene scritto su disco.

[providers.rs](../../src-tauri/src/providers.rs) · [engines.rs](../../src-tauri/src/engines.rs) · [model_files.rs](../../src-tauri/src/model_files.rs) · [Connection.tsx](../../src/Connection.tsx) · [ModelPicker.tsx](../../src/ModelPicker.tsx)

[lib.rs](../../src-tauri/src/lib.rs) · [history.rs](../../src-tauri/src/history.rs) · [config.rs](../../src-tauri/src/config.rs) · [secure.rs](../../src-tauri/src/secure.rs) · [metrics.rs](../../src-tauri/src/metrics.rs)

[api.ts](../../src/api.ts) · [App.tsx](../../src/App.tsx) · [Settings.tsx](../../src/Settings.tsx) · [hooks.ts](../../src/hooks.ts) · [Transcript.tsx](../../src/Transcript.tsx) · [export.ts](../../src/export.ts)

[Come si formano i sottotitoli in diretta](LIVE_TRANSLATION.md) · [Area di notifica](TRAY.md)

---

[Русский](../ru/ARCHITECTURE.md) · [English](../en/ARCHITECTURE.md) · [Українська](../uk/ARCHITECTURE.md) · [Deutsch](../de/ARCHITECTURE.md) · [Français](../fr/ARCHITECTURE.md) · [Español](../es/ARCHITECTURE.md) · [Português](../pt/ARCHITECTURE.md) · **Italiano** · [Nederlands](../nl/ARCHITECTURE.md) · [Polski](../pl/ARCHITECTURE.md) · [Română](../ro/ARCHITECTURE.md) · [日本語](../ja/ARCHITECTURE.md) · [한국어](../ko/ARCHITECTURE.md) · [中文](../zh/ARCHITECTURE.md)
