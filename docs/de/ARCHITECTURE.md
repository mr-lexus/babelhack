# Architektur von Babel Hack

[← Dokumentation](README.md)

Unter Tauri 2 verwaltet Rust eine einzelne Sitzung. Hauptfenster und Untertitelfenster erhalten ihren Zustand über typisierte Nachrichten. Beide verwenden React 18, TypeScript und Vite.

Eine Sitzung verwendet zwei Profile. Deepgram und Vosk liefern laufende Ergebnisse. Whisper und Audio Transcriptions verarbeiten Abschnitte. Die App startet die ausgewählten lokalen Programme vor der Audioaufnahme.

```text
WASAPI / CoreAudio Process Tap / PulseAudio monitor
  → PCM (mono, 16 kHz, 50 × 40 ms) → Deepgram | Vosk | Whisper | Audio Transcriptions
  → TranscriptReconciler → FIFO (32) + watch (1)
  → Chat Completions (SSE | JSON) → Runtime
  → session-state / history-changed → React
```

| Quellcode | Worauf zu achten ist |
| --- | --- |
| [audio.rs](../../src-tauri/src/audio.rs) · [macos_tap.rs](../../src-tauri/src/macos_tap.rs) · [platform.rs](../../src-tauri/src/platform.rs) | Die Aufnahme folgt der ID des gewählten Ausgangs. Linux verwendet dessen PulseAudio- oder PipeWire-Monitor. Unter macOS erfasst der CoreAudio-Tap auch bei Headsets nur die Wiedergabe. Fehlt der Ausgang, erscheint ein Fehler. |
| [recognition.rs](../../src-tauri/src/recognition.rs) · [dg.rs](../../src-tauri/src/dg.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) | Für den Verbindungsaufbau zu Deepgram gelten 15 s, für das Senden 2 s. Nach 3 s Leerlauf sendet der Client `KeepAlive`. Bei temporären Fehlern wartet er 2–16 s. Der achte Fehler in Folge beendet die Erkennung. Fehlendes Audio lässt sich nicht nachholen. |
| [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) | Es läuft eine Anfrage gleichzeitig. Bis zu 32 bestätigte Passagen warten in Reihenfolge. Nur der neueste Entwurf bleibt erhalten. Bei voller Warteschlange endet die Erkennung und das Original erhält eine Markierung. Nach 10.000 Passagen ist eine neue Sitzung nötig. |
| [runtime.rs](../../src-tauri/src/runtime.rs) · [session-store.ts](../../src/session-store.ts) · [Overlay.tsx](../../src/Overlay.tsx) | Jedes Fenster abonniert Ereignisse vor dem Abruf des Zustands und verwirft ältere Versionen. Das Hauptfenster gleicht den Zustand alle 600 ms ab, das Untertitelfenster alle 2 s. Stabile IDs und wiederverwendete Referenzen erlauben React, unveränderte Zeilen zu überspringen. |

## Sitzung und Speicherung

`AppState` hält die aktive `Session` und die gemeinsame `Runtime`. Eine Pause gibt das Gerät frei. Ausstehende Übersetzungen können noch eintreffen. Beim Fortsetzen öffnet sich derselbe Ausgang. Beim Beenden stoppt die Aufnahme und der Client sendet `CloseStream` (Deepgram). Erkennung und Übersetzung haben zusammen 8 s. Danach werden verbleibende Aufgaben abgebrochen und offene Einträge markiert.

Einstellungen und Verlauf werden in eine temporäre Datei geschrieben, synchronisiert und umbenannt. Fehlt `config.json`, gelten Standardwerte. Lesefehler verhindern Sitzungsstart und Überschreiben des Profils. Alte Schlüssel bleiben bis zur jeweiligen Übernahme in den Systemspeicher erhalten. `sessions/<id>.json` ist unverschlüsselt. Demo und ungespeicherte Sitzungen bleiben im Arbeitsspeicher. Audiodaten werden nicht auf die Festplatte geschrieben.

[providers.rs](../../src-tauri/src/providers.rs) · [engines.rs](../../src-tauri/src/engines.rs) · [model_files.rs](../../src-tauri/src/model_files.rs) · [Connection.tsx](../../src/Connection.tsx) · [ModelPicker.tsx](../../src/ModelPicker.tsx)

[lib.rs](../../src-tauri/src/lib.rs) · [history.rs](../../src-tauri/src/history.rs) · [config.rs](../../src-tauri/src/config.rs) · [secure.rs](../../src-tauri/src/secure.rs) · [metrics.rs](../../src-tauri/src/metrics.rs)

[api.ts](../../src/api.ts) · [App.tsx](../../src/App.tsx) · [Settings.tsx](../../src/Settings.tsx) · [hooks.ts](../../src/hooks.ts) · [Transcript.tsx](../../src/Transcript.tsx) · [export.ts](../../src/export.ts)

[Wie Live-Untertitel entstehen](LIVE_TRANSLATION.md) · [Symbol im Infobereich](TRAY.md)

---

[Русский](../ru/ARCHITECTURE.md) · [English](../en/ARCHITECTURE.md) · [Українська](../uk/ARCHITECTURE.md) · **Deutsch** · [Français](../fr/ARCHITECTURE.md) · [Español](../es/ARCHITECTURE.md) · [Português](../pt/ARCHITECTURE.md) · [Italiano](../it/ARCHITECTURE.md) · [Nederlands](../nl/ARCHITECTURE.md) · [Polski](../pl/ARCHITECTURE.md) · [Română](../ro/ARCHITECTURE.md) · [日本語](../ja/ARCHITECTURE.md) · [한국어](../ko/ARCHITECTURE.md) · [中文](../zh/ARCHITECTURE.md)
