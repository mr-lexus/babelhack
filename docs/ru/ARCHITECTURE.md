# Архитектура Babel Hack 0.8

[← Документация](README.md)

В Tauri 2 одной сессией управляет код на Rust. Главное окно и окно субтитров получают её состояние через типизированные сообщения. Оба окна используют React 18, TypeScript и Vite.

```text
WASAPI / CoreAudio Process Tap / PulseAudio monitor
  → PCM (mono, 16 kHz, 50 × 40 ms) → Deepgram (WSS)
  → TranscriptReconciler → FIFO (32) + watch (1)
  → OpenAI Chat Completions → Runtime
  → session-state / history-changed → React
```

| Код | Что проверять |
| --- | --- |
| [audio.rs](../../src-tauri/src/audio.rs) · [macos_tap.rs](../../src-tauri/src/macos_tap.rs) · [platform.rs](../../src-tauri/src/platform.rs) | Захват идёт по ID выбранного выхода. Linux использует его монитор PulseAudio или PipeWire. На macOS через CoreAudio записывается только звук воспроизведения даже у гарнитуры с микрофоном. Если выхода нет, приложение сообщает об ошибке. |
| [dg.rs](../../src-tauri/src/dg.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) | На подключение к Deepgram отведено 15 с, на отправку 2 с. После 3 с простоя клиент отправляет `KeepAlive`. При временном сбое он ждёт 2–16 с. Восьмой сбой подряд останавливает распознавание. Пропущенный звук восстановить нельзя. |
| [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) | В работе один запрос. До 32 подтверждённых фраз ждут своей очереди. Из черновиков остаётся только последний. Переполнение очереди останавливает распознавание и помечает оригинал. После 10 000 фраз начните новую сессию. |
| [runtime.rs](../../src-tauri/src/runtime.rs) · [session-store.ts](../../src/session-store.ts) · [Overlay.tsx](../../src/Overlay.tsx) | Окно подписывается на события до запроса снимка состояния и отклоняет старые версии. Пропуски восполняет сверка каждые 600 мс в главном окне и 2 с в субтитрах. Постоянные ID и повторное использование ссылок позволяют React пропускать неизменившиеся строки. |

## Жизненный цикл сессии и хранение

`AppState` хранит активную `Session` и общий `Runtime`. Пауза освобождает устройство. Перевод уже распознанных фраз может завершиться во время паузы. Продолжение открывает тот же выход. При остановке приложение освобождает устройство и отправляет `CloseStream`. Распознавание и перевод получают вместе 8 с. Оставшиеся задачи отменяются, незавершённые фразы получают отметку об ошибке.

Настройки и историю приложение пишет во временный файл, синхронизирует и переименовывает его. При отсутствии `config.json` действуют настройки по умолчанию. Ошибка чтения блокирует запуск сессии и перезапись профиля. Старые ключи удаляются по одному после успешного переноса в системное хранилище. `sessions/<id>.json` хранится без шифрования. Демо и сессии без сохранения остаются в памяти. Звук на диск не пишется.

[lib.rs](../../src-tauri/src/lib.rs) · [history.rs](../../src-tauri/src/history.rs) · [config.rs](../../src-tauri/src/config.rs) · [secure.rs](../../src-tauri/src/secure.rs) · [metrics.rs](../../src-tauri/src/metrics.rs)

[api.ts](../../src/api.ts) · [App.tsx](../../src/App.tsx) · [Settings.tsx](../../src/Settings.tsx) · [hooks.ts](../../src/hooks.ts) · [Transcript.tsx](../../src/Transcript.tsx) · [export.ts](../../src/export.ts)

[Как формируются субтитры](LIVE_TRANSLATION.md) · [Системный трей](TRAY.md)

---

**Русский** · [English](../en/ARCHITECTURE.md) · [Українська](../uk/ARCHITECTURE.md) · [Deutsch](../de/ARCHITECTURE.md) · [Français](../fr/ARCHITECTURE.md) · [Español](../es/ARCHITECTURE.md) · [Português](../pt/ARCHITECTURE.md) · [Italiano](../it/ARCHITECTURE.md) · [Nederlands](../nl/ARCHITECTURE.md) · [Polski](../pl/ARCHITECTURE.md) · [Română](../ro/ARCHITECTURE.md) · [日本語](../ja/ARCHITECTURE.md) · [한국어](../ko/ARCHITECTURE.md) · [中文](../zh/ARCHITECTURE.md)
