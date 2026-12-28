# Участие в разработке · Babel Hack

[← Документация](README.md)

## [Сообщить об ошибке](https://github.com/mr-lexus/babelhack/issues/new?body=%23%23%23%20%D0%92%D0%B5%D1%80%D1%81%D0%B8%D1%8F%2C%20%D0%9E%D0%A1%20%D0%B8%20%D0%B0%D1%80%D1%85%D0%B8%D1%82%D0%B5%D0%BA%D1%82%D1%83%D1%80%D0%B0%0A%0A%0A%23%23%23%20%D0%A8%D0%B0%D0%B3%D0%B8%20%D0%B2%D0%BE%D1%81%D0%BF%D1%80%D0%BE%D0%B8%D0%B7%D0%B2%D0%B5%D0%B4%D0%B5%D0%BD%D0%B8%D1%8F%0A%0A%0A%23%23%23%20%D0%9E%D0%B6%D0%B8%D0%B4%D0%B0%D0%B5%D0%BC%D1%8B%D0%B9%20%D1%80%D0%B5%D0%B7%D1%83%D0%BB%D1%8C%D1%82%D0%B0%D1%82%0A%0A%0A%23%23%23%20%D0%A4%D0%B0%D0%BA%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B9%20%D1%80%D0%B5%D0%B7%D1%83%D0%BB%D1%8C%D1%82%D0%B0%D1%82%0A%0A)

Воспроизведите проблему на демо или синтетическом звуке. Укажите версию, ОС и архитектуру, для Linux — X11 или Wayland, для сайта — адрес и браузер. Опишите шаги, ожидаемый и фактический результат. Уберите ключи, профиль и личные разговоры.

[Безопасность](SECURITY.md) · [Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Ideas](https://github.com/mr-lexus/babelhack/discussions/categories/ideas)

## Сборка и тесты

Node.js 22.18+ · Rust stable · [Tauri 2](https://v2.tauri.app/start/prerequisites/) · [Системные требования](PLATFORMS.md)

- **Windows** — Rust MSVC, Visual Studio Build Tools (C++, Windows SDK) · `npm run build:windows` (NSIS)
- **macOS** — Xcode Command Line Tools · `xcode-select --install`
- **Ubuntu / Debian**

```sh
sudo apt-get update
sudo apt-get install -y libwebkit2gtk-4.1-dev build-essential curl wget file libxdo-dev libssl-dev librsvg2-dev libasound2-dev libdbus-1-dev libayatana-appindicator3-dev patchelf rpm
```

**Tauri**

```sh
npm ci
npm run tauri dev
```

- Интерфейс · `npm run dev` → [http://127.0.0.1:1430](http://127.0.0.1:1430)
- Windows / macOS / Linux · `npm run build:desktop`
- [app-icon.svg](../../public/brand/app-icon.svg) → `npm run icons`

## Pull request

Сохраните оба файла блокировки зависимостей. Перед отправкой изменений проверьте сборку и тесты. Аппаратные и платные тесты с флагом `--ignored` запускайте отдельно. Обычные тесты не должны записывать личный звук и расходовать баланс API.

```sh
npm run format:check
npm run build
npx playwright install chromium webkit
npm test
cargo fmt --manifest-path src-tauri/Cargo.toml --check
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib
cargo clippy --locked --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings
```

Сохраняйте порядок фраз, оригинал при сбое перевода и ограничение времени остановки. Обновляйте только изменившиеся строки субтитров. Проверяйте доступные имена элементов и управление клавиатурой.

[Архитектура](ARCHITECTURE.md) · [Потоковый перевод](LIVE_TRANSLATION.md) · [Системный трей](TRAY.md) · [CI](../../.github/workflows/desktop.yml)

## Документация

Обновляйте страницы во всех языковых папках. Используйте одинаковые имена файлов и относительные ссылки внутри раздела. В инструкциях сохраняйте русские подписи кнопок.

```sh
node scripts/check-docs.mjs
```

[LANGUAGES](../../src/types.ts) · [docs/](../README.md) · [Сайт проекта](WEBSITE.md) · [Выпуск версии](RELEASING.md)

Изменения распространяются по [Apache-2.0](../../LICENSE). Сохраняйте лицензии и уведомления сторонних авторов. [NOTICE](../../NOTICE)

---

**Русский** · [English](../en/CONTRIBUTING.md) · [Українська](../uk/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Română](../ro/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [한국어](../ko/CONTRIBUTING.md) · [中文](../zh/CONTRIBUTING.md)
