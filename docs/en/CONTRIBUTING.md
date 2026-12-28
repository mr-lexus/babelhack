# Contributing · Babel Hack

[← Documentation](README.md)

## [Report a bug](https://github.com/mr-lexus/babelhack/issues/new?body=%23%23%23%20Version%2C%20OS%20and%20architecture%0A%0A%0A%23%23%23%20Steps%20to%20reproduce%0A%0A%0A%23%23%23%20Expected%20result%0A%0A%0A%23%23%23%20Actual%20result%0A%0A)

Reproduce the problem with the demo or synthetic audio. Include the version, OS and architecture, X11 or Wayland on Linux, and the URL and browser for the website. List steps, expected behavior and actual results. Remove keys, profile data and personal conversations.

[Security](SECURITY.md) · [Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Ideas](https://github.com/mr-lexus/babelhack/discussions/categories/ideas)

## Build and test

Node.js 22.18+ · Rust stable · [Tauri 2](https://v2.tauri.app/start/prerequisites/) · [System requirements](PLATFORMS.md)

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

- Interface · `npm run dev` → [http://127.0.0.1:1430](http://127.0.0.1:1430)
- Windows / macOS / Linux · `npm run build:desktop`
- [app-icon.svg](../../public/brand/app-icon.svg) → `npm run icons`

## Pull request

Keep both lockfiles. Run the build and tests before opening a pull request. Run hardware and paid tests marked `--ignored` separately. Regular tests must avoid personal audio and API charges.

```sh
npm run format:check
npm run build
npx playwright install chromium webkit
npm test
cargo fmt --manifest-path src-tauri/Cargo.toml --check
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib
cargo clippy --locked --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings
```

Keep phrases in order, retain the original on translation failure and bound shutdown time. Update only changed caption lines. Check accessible names and keyboard controls.

[Architecture](ARCHITECTURE.md) · [Streaming translation](LIVE_TRANSLATION.md) · [System tray](TRAY.md) · [CI](../../.github/workflows/desktop.yml)

## Documentation

Update pages in all language folders. Use matching filenames and relative links within each language. Keep the Russian button labels in instructions.

```sh
node scripts/check-docs.mjs
```

[LANGUAGES](../../src/types.ts) · [docs/](../README.md) · [Project website](WEBSITE.md) · [Publishing a release](RELEASING.md)

Contributions use [Apache-2.0](../../LICENSE). Preserve third-party licenses and notices. [NOTICE](../../NOTICE)

---

[Русский](../ru/CONTRIBUTING.md) · **English** · [Українська](../uk/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Română](../ro/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [한국어](../ko/CONTRIBUTING.md) · [中文](../zh/CONTRIBUTING.md)
