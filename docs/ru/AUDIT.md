# История аудита Babel Hack

[← Документация](README.md)

Результаты относятся к конкретным сборкам. Свежие проверки доступны в [GitHub Actions](https://github.com/mr-lexus/babelhack/actions). Текущее поведение описано в [архитектуре](ARCHITECTURE.md).

## Исправления к версии 0.8.0

- При ошибке чтения профиля запись блокируется даже при перемещении окна. Новый профиль создаётся только при отсутствии файла.
- После окончательного сбоя распознавания приложение освобождает аудиоустройство. При разрыве связи непереведённый текст остаётся после предыдущих фраз, а предупреждение о сбое сохраняется.
- Удаление последней сессии очищает оба окна. Поиск работает в архиве. Новая фраза обновляет одну сводку без повторного чтения каталога.
- Трей и оба окна показывают завершение демо. Playwright использует порт 1422, Vite и Tauri используют 1430.

### Windows x64 · 20 декабря 2026 года

Прошли сборки веб-интерфейса и отладочной версии приложения, 41 тест Rust, 32 теста Playwright (Chromium, WebKit, axe), Clippy, rustfmt и Prettier. В отдельном профиле вручную проверили оба окна, управление демо, поиск, отмену удаления и выход.

Семь интеграционных тестов пропустили. Остались без проверки полные сценарии WebView2 CDP и трея, удаление последней записи в приложении, установщики, macOS и Linux.

## Проверка зависимостей

Для 0.7.0 и при повторной проверке `npm audit` не выдал замечаний. OSV оба раза проверил 609 пакетов из реестра. Число уведомлений о прекращении поддержки выросло с шести (`proc-macro-error`, `unic-*` (5)) до десяти (добавились `chrono`, `zbus_names`, `zvariant`, `zvariant_derive`). [Сканер](../../scripts/audit-rust-dependencies.py) исключает локальную версию [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md) с исправлением [RUSTSEC-2024-0429](https://rustsec.org/advisories/RUSTSEC-2024-0429.html).

После изменения Cargo.lock в Windows выполните `cargo tree --locked --manifest-path src-tauri/Cargo.toml -p cpal --depth 1`. Для `cpal 0.18.1` проверены `windows` и `windows-core` версии 0.62.2. Сочетание с `windows-core` 0.61.2 приводило к ошибкам E0277 и E0599.

## Первая проверка 0.2 · 3 октября 2026 года

Ограниченная очередь FIFO сохраняла финальные реплики, включая повторы. На остановку сессии отводилось восемь секунд. При ошибке перевода сохранялся оригинал. Ключи переносились независимо. Обновление rustls с 0.23.43 до 0.23.45 устранило [RUSTSEC-2026-0285](https://rustsec.org/advisories/RUSTSEC-2026-0285.html).

Прошли 29 тестов Rust, три отдельные интеграционные проверки и семь тестов Playwright. Собраны EXE и NSIS для Windows x64. Короткий синтетический пример подтвердил только доступ к API. В отчёте также отмечены [RUSTSEC-2024-0370](https://rustsec.org/advisories/RUSTSEC-2024-0370.html) и [RUSTSEC-2025-0100](https://rustsec.org/advisories/RUSTSEC-2025-0100.html).

[OpenAI](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-5.2) · [Deepgram](https://developers.deepgram.com/reference/speech-to-text/listen-streaming) · [CloseStream](https://developers.deepgram.com/docs/close-stream) · [KeepAlive](https://developers.deepgram.com/docs/audio-keep-alive)

[Полный отчёт на русском](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/AUDIT.md)

---

**Русский** · [English](../en/AUDIT.md) · [Українська](../uk/AUDIT.md) · [Deutsch](../de/AUDIT.md) · [Français](../fr/AUDIT.md) · [Español](../es/AUDIT.md) · [Português](../pt/AUDIT.md) · [Italiano](../it/AUDIT.md) · [Nederlands](../nl/AUDIT.md) · [Polski](../pl/AUDIT.md) · [Română](../ro/AUDIT.md) · [日本語](../ja/AUDIT.md) · [한국어](../ko/AUDIT.md) · [中文](../zh/AUDIT.md)
