# Участь у розробці · Babel Hack

[← Документація](README.md)

## [Повідомити про помилку](https://github.com/mr-lexus/babelhack/issues/new?body=%23%23%23%20%D0%92%D0%B5%D1%80%D1%81%D1%96%D1%8F%2C%20%D0%9E%D0%A1%20%D1%96%20%D0%B0%D1%80%D1%85%D1%96%D1%82%D0%B5%D0%BA%D1%82%D1%83%D1%80%D0%B0%0A%0A%0A%23%23%23%20%D0%9A%D1%80%D0%BE%D0%BA%D0%B8%20%D0%B2%D1%96%D0%B4%D1%82%D0%B2%D0%BE%D1%80%D0%B5%D0%BD%D0%BD%D1%8F%0A%0A%0A%23%23%23%20%D0%9E%D1%87%D1%96%D0%BA%D1%83%D0%B2%D0%B0%D0%BD%D0%B8%D0%B9%20%D1%80%D0%B5%D0%B7%D1%83%D0%BB%D1%8C%D1%82%D0%B0%D1%82%0A%0A%0A%23%23%23%20%D0%A4%D0%B0%D0%BA%D1%82%D0%B8%D1%87%D0%BD%D0%B8%D0%B9%20%D1%80%D0%B5%D0%B7%D1%83%D0%BB%D1%8C%D1%82%D0%B0%D1%82%0A%0A)

Відтворіть проблему на демо чи синтетичному звуці. Укажіть версію, ОС і архітектуру, для Linux — X11 або Wayland, для сайту — адресу й браузер. Опишіть кроки, очікуваний і фактичний результат. Вилучіть ключі, дані профілю й приватні розмови.

[Безпека](SECURITY.md) · [Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Ideas](https://github.com/mr-lexus/babelhack/discussions/categories/ideas)

## Збірка й тести

Node.js 22.18+ · Rust stable · [Tauri 2](https://v2.tauri.app/start/prerequisites/) · [Системні вимоги](PLATFORMS.md)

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

- Інтерфейс · `npm run dev` → [http://127.0.0.1:1430](http://127.0.0.1:1430)
- Windows / macOS / Linux · `npm run build:desktop`
- [app-icon.svg](../../public/brand/app-icon.svg) → `npm run icons`

## Pull request

Збережіть обидва файли фіксації залежностей. Перед запитом на злиття перевірте збірку й тести. Апаратні та платні тести з `--ignored` запускайте окремо. Звичайні тести не мають записувати приватний звук чи витрачати кошти на API.

```sh
npm run format:check
npm run build
npx playwright install chromium webkit
npm test
cargo fmt --manifest-path src-tauri/Cargo.toml --check
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib
cargo clippy --locked --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings
```

Зберігайте порядок фраз, оригінал у разі помилки перекладу та обмеження часу завершення. Оновлюйте лише змінені рядки субтитрів. Перевіряйте доступні назви елементів і керування клавіатурою.

[Архітектура](ARCHITECTURE.md) · [Потоковий переклад](LIVE_TRANSLATION.md) · [Системний трей](TRAY.md) · [CI](../../.github/workflows/desktop.yml)

## Документація

Оновлюйте сторінки в усіх мовних папках. Зберігайте однакові назви файлів і відносні посилання в межах кожної мови. Залишайте російські підписи кнопок в інструкціях.

```sh
node scripts/check-docs.mjs
```

[LANGUAGES](../../src/types.ts) · [docs/](../README.md) · [Сайт проєкту](WEBSITE.md) · [Випуск версії](RELEASING.md)

Зміни поширюються за [Apache-2.0](../../LICENSE). Зберігайте ліцензії та повідомлення сторонніх авторів. [NOTICE](../../NOTICE)

---

[Русский](../ru/CONTRIBUTING.md) · [English](../en/CONTRIBUTING.md) · **Українська** · [Deutsch](../de/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Română](../ro/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [한국어](../ko/CONTRIBUTING.md) · [中文](../zh/CONTRIBUTING.md)
