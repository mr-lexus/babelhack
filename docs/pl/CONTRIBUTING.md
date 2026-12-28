# Jak pomóc w rozwoju · Babel Hack

[← Dokumentacja](README.md)

## [Zgłoś błąd](https://github.com/mr-lexus/babelhack/issues/new?body=%23%23%23%20Wersja%2C%20system%20i%20architektura%0A%0A%0A%23%23%23%20Kroki%20do%20odtworzenia%0A%0A%0A%23%23%23%20Oczekiwany%20wynik%0A%0A%0A%23%23%23%20Faktyczny%20wynik%0A%0A)

Odtwórz problem za pomocą dema lub syntetycznego dźwięku. Podaj wersję, system i architekturę, X11 lub Wayland w systemie Linux, a dla strony adres i przeglądarkę. Opisz kroki oraz oczekiwany i faktyczny wynik. Usuń klucze, dane profilu i prywatne rozmowy.

[Bezpieczeństwo](SECURITY.md) · [Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Ideas](https://github.com/mr-lexus/babelhack/discussions/categories/ideas)

## Budowanie i testy

Node.js 22.18+ · Rust stable · [Tauri 2](https://v2.tauri.app/start/prerequisites/) · [Wymagania systemowe](PLATFORMS.md)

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

- Interfejs · `npm run dev` → [http://127.0.0.1:1430](http://127.0.0.1:1430)
- Windows / macOS / Linux · `npm run build:desktop`
- [app-icon.svg](../../public/brand/app-icon.svg) → `npm run icons`

## Pull request

Zachowaj oba pliki blokady zależności. Zbuduj aplikację i uruchom testy przed wysłaniem zmian. Testy sprzętowe i płatne z `--ignored` uruchamiaj osobno. Zwykłe testy nie mogą nagrywać prywatnych rozmów ani naliczać opłat za API.

```sh
npm run format:check
npm run build
npx playwright install chromium webkit
npm test
cargo fmt --manifest-path src-tauri/Cargo.toml --check
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib
cargo clippy --locked --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings
```

Zachowaj kolejność zdań, oryginał w razie błędu tłumaczenia i limit czasu zamykania. Odświeżaj tylko zmienione wiersze napisów. Sprawdź dostępne nazwy elementów i obsługę klawiaturą.

[Architektura](ARCHITECTURE.md) · [Tłumaczenie strumieniowe](LIVE_TRANSLATION.md) · [Zasobnik systemowy](TRAY.md) · [CI](../../.github/workflows/desktop.yml)

## Dokumentacja

Aktualizuj strony we wszystkich katalogach językowych. Używaj tych samych nazw plików i odnośników względnych w obrębie języka. Zachowaj rosyjskie etykiety przycisków w instrukcjach.

```sh
node scripts/check-docs.mjs
```

[LANGUAGES](../../src/types.ts) · [docs/](../README.md) · [Strona projektu](WEBSITE.md) · [Publikowanie wersji](RELEASING.md)

Zmiany podlegają licencji [Apache-2.0](../../LICENSE). Zachowaj licencje i informacje o autorach zewnętrznych. [NOTICE](../../NOTICE)

---

[Русский](../ru/CONTRIBUTING.md) · [English](../en/CONTRIBUTING.md) · [Українська](../uk/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md) · **Polski** · [Română](../ro/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [한국어](../ko/CONTRIBUTING.md) · [中文](../zh/CONTRIBUTING.md)
