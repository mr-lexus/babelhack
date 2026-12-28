# Bijdragen · Babel Hack

[← Documentatie](README.md)

## [Een fout melden](https://github.com/mr-lexus/babelhack/issues/new?body=%23%23%23%20Versie%2C%20besturingssysteem%20en%20architectuur%0A%0A%0A%23%23%23%20Stappen%20om%20het%20probleem%20te%20reproduceren%0A%0A%0A%23%23%23%20Verwacht%20resultaat%0A%0A%0A%23%23%23%20Werkelijk%20resultaat%0A%0A)

Reproduceer het probleem met de demo of synthetische audio. Vermeld versie, systeem en architectuur, X11 of Wayland op Linux en URL en browser bij de website. Beschrijf de stappen en het verwachte en werkelijke resultaat. Verwijder sleutels, profielgegevens en privégesprekken.

[Beveiliging](SECURITY.md) · [Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Ideas](https://github.com/mr-lexus/babelhack/discussions/categories/ideas)

## Bouwen en testen

Node.js 22.18+ · Rust stable · [Tauri 2](https://v2.tauri.app/start/prerequisites/) · [Systeemvereisten](PLATFORMS.md)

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

Bewaar beide lockbestanden. Bouw en test voor je een pull request opent. Voer hardwaretests en betaalde tests met `--ignored` apart uit. Reguliere tests mogen geen privégesprekken opnemen of API-kosten veroorzaken.

```sh
npm run format:check
npm run build
npx playwright install chromium webkit
npm test
cargo fmt --manifest-path src-tauri/Cargo.toml --check
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib
cargo clippy --locked --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings
```

Behoud de volgorde van zinnen, bewaar bij een vertaalfout het origineel en houd de afsluittijd begrensd. Werk alleen gewijzigde ondertitelregels bij. Controleer toegankelijke namen en toetsenbordbediening.

[Architectuur](ARCHITECTURE.md) · [Streamingvertaling](LIVE_TRANSLATION.md) · [Systeemvak](TRAY.md) · [CI](../../.github/workflows/desktop.yml)

## Documentatie

Werk de pagina’s in alle taalmappen bij. Gebruik dezelfde bestandsnamen en relatieve links binnen elke taal. Behoud de Russische knopteksten in de instructies.

```sh
node scripts/check-docs.mjs
```

[LANGUAGES](../../src/types.ts) · [docs/](../README.md) · [Projectwebsite](WEBSITE.md) · [Een versie uitbrengen](RELEASING.md)

Bijdragen vallen onder [Apache-2.0](../../LICENSE). Behoud licenties en vermeldingen van derden. [NOTICE](../../NOTICE)

---

[Русский](../ru/CONTRIBUTING.md) · [English](../en/CONTRIBUTING.md) · [Українська](../uk/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · **Nederlands** · [Polski](../pl/CONTRIBUTING.md) · [Română](../ro/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [한국어](../ko/CONTRIBUTING.md) · [中文](../zh/CONTRIBUTING.md)
