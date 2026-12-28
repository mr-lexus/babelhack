# Історія аудиту Babel Hack

[← Документація](README.md)

Результати стосуються конкретних збірок. Останні перевірки доступні в [GitHub Actions](https://github.com/mr-lexus/babelhack/actions). Поточну поведінку описано в [архітектурі](ARCHITECTURE.md).

## Виправлення у версії 0.8.0

- Якщо профіль не вдається прочитати, запис блокується навіть під час переміщення вікна. Новий профіль створюється лише за відсутності файлу.
- Після остаточного збою розпізнавання застосунок звільняє аудіопристрій. У разі розриву зв’язку неперекладений текст залишається після попередніх фраз, а попередження про збій зберігається.
- Видалення останнього сеансу очищає обидва вікна. Пошук працює в архіві. Нова фраза оновлює відомості про один сеанс без повторного читання каталогу.
- Меню в треї та обидва вікна показують завершення демонстрації. Playwright використовує порт 1422, Vite і Tauri — 1430.

### Windows x64 · 20 грудня 2026 року

Успішно зібрали вебінтерфейс і налагоджувальну версію застосунку. Пройшли 41 тест Rust, 32 тести Playwright (Chromium, WebKit, axe), Clippy, rustfmt і Prettier. В окремому профілі вручну перевірили обидва вікна, керування демонстрацією, пошук, скасування видалення й вихід.

Сім інтеграційних тестів пропустили. Не перевіряли повні сценарії WebView2 CDP і трея, фактичне видалення останнього запису в застосунку, інсталятори, macOS і Linux.

## Перевірка залежностей

Для 0.7.0 і під час повторної перевірки `npm audit` не виявив проблем. OSV щоразу перевіряв 609 пакетів із реєстру. Кількість повідомлень про припинення підтримки зросла із шести (`proc-macro-error`, `unic-*` (5)) до десяти (додалися `chrono`, `zbus_names`, `zvariant`, `zvariant_derive`). [Сканер](../../scripts/audit-rust-dependencies.py) виключає локальну версію [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md) із виправленням [RUSTSEC-2024-0429](https://rustsec.org/advisories/RUSTSEC-2024-0429.html).

Після зміни Cargo.lock у Windows виконайте `cargo tree --locked --manifest-path src-tauri/Cargo.toml -p cpal --depth 1`. Для `cpal 0.18.1` перевірено `windows` і `windows-core` версії 0.62.2. Поєднання з `windows-core` 0.61.2 спричиняло помилки E0277 та E0599.

## Перевірка 0.2 · 3 жовтня 2026 року

Обмежена черга FIFO зберігала остаточні репліки, зокрема повтори. На завершення сеансу відводили вісім секунд. У разі помилки перекладу зберігався оригінал. Кожен ключ переносився окремо. Оновлення rustls з 0.23.43 до 0.23.45 усунуло [RUSTSEC-2026-0285](https://rustsec.org/advisories/RUSTSEC-2026-0285.html).

Пройшли 29 тестів Rust, три окремі інтеграційні перевірки та сім тестів Playwright. Зібрали EXE та NSIS для Windows x64. Короткий синтетичний зразок підтвердив лише зв’язок з API. У звіті також відзначено [RUSTSEC-2024-0370](https://rustsec.org/advisories/RUSTSEC-2024-0370.html) та [RUSTSEC-2025-0100](https://rustsec.org/advisories/RUSTSEC-2025-0100.html).

[OpenAI](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-5.2) · [Deepgram](https://developers.deepgram.com/reference/speech-to-text/listen-streaming) · [CloseStream](https://developers.deepgram.com/docs/close-stream) · [KeepAlive](https://developers.deepgram.com/docs/audio-keep-alive)

[Повний звіт російською](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/AUDIT.md)

---

[Русский](../ru/AUDIT.md) · [English](../en/AUDIT.md) · **Українська** · [Deutsch](../de/AUDIT.md) · [Français](../fr/AUDIT.md) · [Español](../es/AUDIT.md) · [Português](../pt/AUDIT.md) · [Italiano](../it/AUDIT.md) · [Nederlands](../nl/AUDIT.md) · [Polski](../pl/AUDIT.md) · [Română](../ro/AUDIT.md) · [日本語](../ja/AUDIT.md) · [한국어](../ko/AUDIT.md) · [中文](../zh/AUDIT.md)
