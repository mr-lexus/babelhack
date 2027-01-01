# Architektura Babel Hack

[← Dokumentacja](README.md)

W Tauri 2 kod w języku Rust zarządza jedną sesją naraz. Okno główne i okno napisów otrzymują stan sesji w komunikatach o określonych typach. Oba korzystają z React 18, TypeScript i Vite.

Każda sesja korzysta z dwóch profili. Deepgram i Vosk przesyłają tekst na bieżąco. Whisper i Audio Transcriptions przetwarzają fragmenty. Aplikacja uruchamia wybrane silniki lokalne przed rozpoczęciem przechwytywania dźwięku.

```text
WASAPI / CoreAudio Process Tap / PulseAudio monitor
  → PCM (mono, 16 kHz, 50 × 40 ms) → Deepgram | Vosk | Whisper | Audio Transcriptions
  → TranscriptReconciler → FIFO (32) + watch (1)
  → Chat Completions (SSE | JSON) → Runtime
  → session-state / history-changed → React
```

| Kod | Co sprawdzić |
| --- | --- |
| [audio.rs](../../src-tauri/src/audio.rs) · [macos_tap.rs](../../src-tauri/src/macos_tap.rs) · [platform.rs](../../src-tauri/src/platform.rs) | Przechwytywanie używa ID wybranego wyjścia. Linux korzysta z jego monitora PulseAudio lub PipeWire. W macOS CoreAudio przechwytuje tylko odtwarzany dźwięk nawet w zestawie słuchawkowym z mikrofonem. Brak wyjścia powoduje błąd. |
| [recognition.rs](../../src-tauri/src/recognition.rs) · [dg.rs](../../src-tauri/src/dg.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) | Klient ma 15 s na połączenie z Deepgram i 2 s na wysłanie wiadomości. Po 3 s bezczynności wysyła `KeepAlive`. Przy przejściowej awarii czeka 2–16 s. Ósmy kolejny błąd zatrzymuje rozpoznawanie. Utraconego dźwięku nie można odzyskać. |
| [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) | W danym momencie trwa jedno żądanie. W kolejce czekają maksymalnie 32 potwierdzone fragmenty. Pozostaje tylko najnowsza wersja robocza. Pełna kolejka zatrzymuje rozpoznawanie i oznacza oryginał. Po 10 000 fragmentów rozpocznij nową sesję. |
| [runtime.rs](../../src-tauri/src/runtime.rs) · [session-store.ts](../../src/session-store.ts) · [Overlay.tsx](../../src/Overlay.tsx) | Każde okno subskrybuje zdarzenia przed pobraniem stanu i odrzuca stare wersje. Kontrola co 600 ms w oknie głównym i co 2 s w napisach uzupełnia pominięte aktualizacje. Stałe ID i współdzielone odwołania pozwalają bibliotece React pomijać niezmienione wiersze. |

## Cykl życia sesji i zapis danych

`AppState` przechowuje aktywną sesję `Session` i współdzielony `Runtime`. Pauza zwalnia urządzenie, a oczekujące tłumaczenia mogą się zakończyć. Wznowienie ponownie otwiera to samo wyjście. Zatrzymanie zwalnia urządzenie i wysyła `CloseStream` (Deepgram). Rozpoznawanie i tłumaczenie mają łącznie 8 s. Pozostałe zadania są anulowane, a niepełne wpisy oznaczane.

Aplikacja zapisuje ustawienia i historię w pliku tymczasowym, synchronizuje go i zmienia jego nazwę. Brak `config.json` oznacza użycie wartości domyślnych. Błąd odczytu blokuje rozpoczęcie sesji i nadpisanie profilu. Każdy stary klucz pozostaje do czasu udanego przeniesienia do magazynu systemowego. Plik `sessions/<id>.json` nie jest szyfrowany. Demo i niezapisane sesje pozostają w pamięci. Dźwięk nie trafia na dysk.

[providers.rs](../../src-tauri/src/providers.rs) · [engines.rs](../../src-tauri/src/engines.rs) · [model_files.rs](../../src-tauri/src/model_files.rs) · [Connection.tsx](../../src/Connection.tsx) · [ModelPicker.tsx](../../src/ModelPicker.tsx)

[lib.rs](../../src-tauri/src/lib.rs) · [history.rs](../../src-tauri/src/history.rs) · [config.rs](../../src-tauri/src/config.rs) · [secure.rs](../../src-tauri/src/secure.rs) · [metrics.rs](../../src-tauri/src/metrics.rs)

[api.ts](../../src/api.ts) · [App.tsx](../../src/App.tsx) · [Settings.tsx](../../src/Settings.tsx) · [hooks.ts](../../src/hooks.ts) · [Transcript.tsx](../../src/Transcript.tsx) · [export.ts](../../src/export.ts)

[Jak powstają napisy na żywo](LIVE_TRANSLATION.md) · [Obszar powiadomień](TRAY.md)

---

[Русский](../ru/ARCHITECTURE.md) · [English](../en/ARCHITECTURE.md) · [Українська](../uk/ARCHITECTURE.md) · [Deutsch](../de/ARCHITECTURE.md) · [Français](../fr/ARCHITECTURE.md) · [Español](../es/ARCHITECTURE.md) · [Português](../pt/ARCHITECTURE.md) · [Italiano](../it/ARCHITECTURE.md) · [Nederlands](../nl/ARCHITECTURE.md) · **Polski** · [Română](../ro/ARCHITECTURE.md) · [日本語](../ja/ARCHITECTURE.md) · [한국어](../ko/ARCHITECTURE.md) · [中文](../zh/ARCHITECTURE.md)
