# Архітектура Babel Hack

[← Документація](README.md)

У Tauri 2 код на Rust керує одним сеансом. Головне вікно й вікно субтитрів отримують його стан через типізовані повідомлення. Обидва вікна використовують React 18, TypeScript і Vite.

Сеанс використовує два профілі. Deepgram і Vosk передають текст потоком. Whisper та Audio Transcriptions обробляють фрагменти. Перед захопленням звуку застосунок запускає вибрані локальні рушії.

```text
WASAPI / CoreAudio Process Tap / PulseAudio monitor
  → PCM (mono, 16 kHz, 50 × 40 ms) → Deepgram | Vosk | Whisper | Audio Transcriptions
  → TranscriptReconciler → FIFO (32) + watch (1)
  → Chat Completions (SSE | JSON) → Runtime
  → session-state / history-changed → React
```

| Код | Що перевіряти |
| --- | --- |
| [audio.rs](../../src-tauri/src/audio.rs) · [macos_tap.rs](../../src-tauri/src/macos_tap.rs) · [platform.rs](../../src-tauri/src/platform.rs) | Захоплення відбувається за ID вибраного виходу. Linux використовує його монітор PulseAudio або PipeWire. У macOS навіть для гарнітури з мікрофоном CoreAudio захоплює лише звук відтворення. Якщо вихід відсутній, програма повідомляє про помилку. |
| [recognition.rs](../../src-tauri/src/recognition.rs) · [dg.rs](../../src-tauri/src/dg.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) | На підключення до Deepgram відведено 15 с, на надсилання 2 с. Після 3 с простою клієнт надсилає `KeepAlive`. У разі тимчасового збою він чекає 2–16 с. Восьмий збій поспіль зупиняє розпізнавання. Втрачений звук не відновлюється. |
| [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) | Активний лише один запит. До 32 підтверджених фраз чекають у черзі. З чернеток залишається лише остання. Переповнення черги зупиняє розпізнавання й позначає оригінал. Після 10 000 фраз почніть новий сеанс. |
| [runtime.rs](../../src-tauri/src/runtime.rs) · [session-store.ts](../../src/session-store.ts) · [Overlay.tsx](../../src/Overlay.tsx) | Вікно підписується на події до запиту знімка стану та відкидає старі версії. Звіряння кожні 600 мс у головному вікні та 2 с у субтитрах відновлює пропущені зміни. Сталі ID й повторне використання посилань дають React змогу пропускати незмінені рядки. |

## Життєвий цикл сеансу й дані

`AppState` зберігає активний сеанс `Session` і спільний `Runtime`. Пауза звільняє пристрій. Під час паузи може завершитися переклад уже розпізнаних фраз. Відновлення знову відкриває той самий вихід. Зупинка звільняє пристрій і надсилає `CloseStream` (Deepgram). Розпізнавання й переклад мають разом 8 с. Решта завдань скасовуються, незавершені фрази отримують позначку помилки.

Програма записує налаштування й історію в тимчасовий файл, синхронізує та перейменовує його. Без `config.json` діють типові значення. Помилка читання блокує запуск сеансу й перезапис профілю. Старі ключі видаляються по одному після перенесення до системного сховища. `sessions/<id>.json` зберігається без шифрування. Демо й сеанси без збереження залишаються в пам’яті. Звук на диск не записується.

[providers.rs](../../src-tauri/src/providers.rs) · [engines.rs](../../src-tauri/src/engines.rs) · [model_files.rs](../../src-tauri/src/model_files.rs) · [Connection.tsx](../../src/Connection.tsx) · [ModelPicker.tsx](../../src/ModelPicker.tsx)

[lib.rs](../../src-tauri/src/lib.rs) · [history.rs](../../src-tauri/src/history.rs) · [config.rs](../../src-tauri/src/config.rs) · [secure.rs](../../src-tauri/src/secure.rs) · [metrics.rs](../../src-tauri/src/metrics.rs)

[api.ts](../../src/api.ts) · [App.tsx](../../src/App.tsx) · [Settings.tsx](../../src/Settings.tsx) · [hooks.ts](../../src/hooks.ts) · [Transcript.tsx](../../src/Transcript.tsx) · [export.ts](../../src/export.ts)

[Як формуються субтитри](LIVE_TRANSLATION.md) · [Системний трей](TRAY.md)

---

[Русский](../ru/ARCHITECTURE.md) · [English](../en/ARCHITECTURE.md) · **Українська** · [Deutsch](../de/ARCHITECTURE.md) · [Français](../fr/ARCHITECTURE.md) · [Español](../es/ARCHITECTURE.md) · [Português](../pt/ARCHITECTURE.md) · [Italiano](../it/ARCHITECTURE.md) · [Nederlands](../nl/ARCHITECTURE.md) · [Polski](../pl/ARCHITECTURE.md) · [Română](../ro/ARCHITECTURE.md) · [日本語](../ja/ARCHITECTURE.md) · [한국어](../ko/ARCHITECTURE.md) · [中文](../zh/ARCHITECTURE.md)
