# Cum poți contribui · Babel Hack

[← Documentație](README.md)

## [Raportează o eroare](https://github.com/mr-lexus/babelhack/issues/new?body=%23%23%23%20Versiune%2C%20sistem%20%C8%99i%20arhitectur%C4%83%0A%0A%0A%23%23%23%20Pa%C8%99i%20de%20reproducere%0A%0A%0A%23%23%23%20Rezultat%20a%C8%99teptat%0A%0A%0A%23%23%23%20Rezultat%20ob%C8%9Binut%0A%0A)

Reprodu problema cu demonstrația sau cu sunet sintetic. Precizează versiunea, sistemul și arhitectura, X11 sau Wayland pe Linux și adresa și browserul pentru site. Descrie pașii, rezultatul așteptat și cel obținut. Elimină cheile, datele profilului și conversațiile private.

[Securitate](SECURITY.md) · [Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Ideas](https://github.com/mr-lexus/babelhack/discussions/categories/ideas)

## Compilare și teste

Node.js 22.18+ · Rust stable · [Tauri 2](https://v2.tauri.app/start/prerequisites/) · [Cerințe de sistem](PLATFORMS.md)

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

- Interfață · `npm run dev` → [http://127.0.0.1:1430](http://127.0.0.1:1430)
- Windows / macOS / Linux · `npm run build:desktop`
- [app-icon.svg](../../public/brand/app-icon.svg) → `npm run icons`

## Pull request

Păstrează ambele fișiere de blocare a dependențelor. Compilează și rulează testele înainte de a trimite modificări. Rulează separat testele hardware și cele cu plată marcate cu `--ignored`. Testele obișnuite trebuie să evite înregistrările private și costurile API.

```sh
npm run format:check
npm run build
npx playwright install chromium webkit
npm test
cargo fmt --manifest-path src-tauri/Cargo.toml --check
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib
cargo clippy --locked --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings
```

Păstrează ordinea frazelor, originalul în cazul unei erori de traducere și limita de timp la oprire. Actualizează doar rândurile de subtitrări modificate. Verifică numele accesibile și comenzile de la tastatură.

[Arhitectură](ARCHITECTURE.md) · [Traducere în timp real](LIVE_TRANSLATION.md) · [Zona de notificare](TRAY.md) · [CI](../../.github/workflows/desktop.yml)

## Documentație

Actualizează paginile din toate dosarele de limbă. Folosește aceleași nume de fișiere și legături relative în fiecare limbă. Păstrează denumirile rusești ale butoanelor în instrucțiuni.

```sh
node scripts/check-docs.mjs
```

[LANGUAGES](../../src/types.ts) · [docs/](../README.md) · [Site-ul proiectului](WEBSITE.md) · [Publicarea unei versiuni](RELEASING.md)

Contribuțiile se distribuie sub licența [Apache-2.0](../../LICENSE). Păstrează licențele și notificările terților. [NOTICE](../../NOTICE)

---

[Русский](../ru/CONTRIBUTING.md) · [English](../en/CONTRIBUTING.md) · [Українська](../uk/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · **Română** · [日本語](../ja/CONTRIBUTING.md) · [한국어](../ko/CONTRIBUTING.md) · [中文](../zh/CONTRIBUTING.md)
