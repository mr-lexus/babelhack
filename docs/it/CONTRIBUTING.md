# Come contribuire · Babel Hack

[← Documentazione](README.md)

## [Segnala un errore](https://github.com/mr-lexus/babelhack/issues/new?body=%23%23%23%20Versione%2C%20sistema%20e%20architettura%0A%0A%0A%23%23%23%20Passaggi%20per%20riprodurre%20il%20problema%0A%0A%0A%23%23%23%20Risultato%20atteso%0A%0A%0A%23%23%23%20Risultato%20effettivo%0A%0A)

Riproduci il problema con la demo o con audio sintetico. Indica versione, sistema e architettura, X11 o Wayland su Linux, URL e browser per il sito. Descrivi i passaggi e i risultati atteso ed effettivo. Rimuovi chiavi, dati del profilo e conversazioni private.

[Sicurezza](SECURITY.md) · [Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Ideas](https://github.com/mr-lexus/babelhack/discussions/categories/ideas)

## Compilazione e test

Node.js 22.18+ · Rust stable · [Tauri 2](https://v2.tauri.app/start/prerequisites/) · [Requisiti di sistema](PLATFORMS.md)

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

- Interfaccia · `npm run dev` → [http://127.0.0.1:1430](http://127.0.0.1:1430)
- Windows / macOS / Linux · `npm run build:desktop`
- [app-icon.svg](../../public/brand/app-icon.svg) → `npm run icons`

## Pull request

Conserva entrambi i file di blocco. Compila ed esegui i test prima di proporre modifiche. Esegui separatamente i test hardware e quelli a pagamento con `--ignored`. I test ordinari devono evitare registrazioni private e costi API.

```sh
npm run format:check
npm run build
npx playwright install chromium webkit
npm test
cargo fmt --manifest-path src-tauri/Cargo.toml --check
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib
cargo clippy --locked --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings
```

Mantieni l’ordine delle frasi, l’originale in caso di errore di traduzione e un tempo massimo per l’arresto. Aggiorna solo le righe di sottotitoli modificate. Verifica i nomi accessibili e i comandi da tastiera.

[Architettura](ARCHITECTURE.md) · [Traduzione in tempo reale](LIVE_TRANSLATION.md) · [Area di notifica](TRAY.md) · [CI](../../.github/workflows/desktop.yml)

## Documentazione

Aggiorna le pagine nelle cartelle di tutte le lingue. Usa gli stessi nomi di file e collegamenti relativi per ogni lingua. Mantieni le etichette russe dei pulsanti nelle istruzioni.

```sh
node scripts/check-docs.mjs
```

[LANGUAGES](../../src/types.ts) · [docs/](../README.md) · [Sito del progetto](WEBSITE.md) · [Pubblicare una versione](RELEASING.md)

I contributi sono distribuiti con licenza [Apache-2.0](../../LICENSE). Conserva le licenze e le note di terzi. [NOTICE](../../NOTICE)

---

[Русский](../ru/CONTRIBUTING.md) · [English](../en/CONTRIBUTING.md) · [Українська](../uk/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · **Italiano** · [Nederlands](../nl/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Română](../ro/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [한국어](../ko/CONTRIBUTING.md) · [中文](../zh/CONTRIBUTING.md)
