# Mitwirken · Babel Hack

[← Dokumentation](README.md)

## [Fehler melden](https://github.com/mr-lexus/babelhack/issues/new?body=%23%23%23%20Version%2C%20Betriebssystem%20und%20Architektur%0A%0A%0A%23%23%23%20Schritte%20zur%20Reproduktion%0A%0A%0A%23%23%23%20Erwartetes%20Ergebnis%0A%0A%0A%23%23%23%20Tats%C3%A4chliches%20Ergebnis%0A%0A)

Das Problem mit der Demo oder synthetischem Ton reproduzieren. Version, Betriebssystem und Architektur angeben, bei Linux X11 oder Wayland, bei der Website URL und Browser. Schritte, erwartetes und tatsächliches Ergebnis beschreiben. Schlüssel, Profildaten und private Gespräche entfernen.

[Sicherheit](SECURITY.md) · [Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Ideas](https://github.com/mr-lexus/babelhack/discussions/categories/ideas)

## Bauen und testen

Node.js 22.18+ · Rust stable · [Tauri 2](https://v2.tauri.app/start/prerequisites/) · [Systemanforderungen](PLATFORMS.md)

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

- Oberfläche · `npm run dev` → [http://127.0.0.1:1430](http://127.0.0.1:1430)
- Windows / macOS / Linux · `npm run build:desktop`
- [app-icon.svg](../../public/brand/app-icon.svg) → `npm run icons`

## Pull request

Beide Lockdateien beibehalten. Vor dem Pull Request Build und Tests ausführen. Hardwaretests und kostenpflichtige Tests mit `--ignored` getrennt starten. Reguläre Tests dürfen keine privaten Audiodaten aufnehmen oder API-Kosten verursachen.

```sh
npm run format:check
npm run build
npx playwright install chromium webkit
npm test
cargo fmt --manifest-path src-tauri/Cargo.toml --check
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib
cargo clippy --locked --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings
```

Die Reihenfolge der Sätze, bei Übersetzungsfehlern den Originaltext und beim Beenden die Zeitgrenze wahren. Nur geänderte Untertitelzeilen aktualisieren. Zugängliche Namen und Tastaturbedienung prüfen.

[Architektur](ARCHITECTURE.md) · [Übersetzung im Livestream](LIVE_TRANSLATION.md) · [Infobereich](TRAY.md) · [CI](../../.github/workflows/desktop.yml)

## Dokumentation

Seiten in allen Sprachordnern aktualisieren. Gleiche Dateinamen und relative Links innerhalb jeder Sprache verwenden. Russische Schaltflächenbeschriftungen in Anleitungen beibehalten.

```sh
node scripts/check-docs.mjs
```

[LANGUAGES](../../src/types.ts) · [docs/](../README.md) · [Projektwebsite](WEBSITE.md) · [Version veröffentlichen](RELEASING.md)

Beiträge stehen unter [Apache-2.0](../../LICENSE). Lizenzen und Hinweise Dritter beibehalten. [NOTICE](../../NOTICE)

---

[Русский](../ru/CONTRIBUTING.md) · [English](../en/CONTRIBUTING.md) · [Українська](../uk/CONTRIBUTING.md) · **Deutsch** · [Français](../fr/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Română](../ro/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [한국어](../ko/CONTRIBUTING.md) · [中文](../zh/CONTRIBUTING.md)
