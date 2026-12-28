# Contribuer · Babel Hack

[← Documentation](README.md)

## [Signaler un problème](https://github.com/mr-lexus/babelhack/issues/new?body=%23%23%23%20Version%2C%20syst%C3%A8me%20et%20architecture%0A%0A%0A%23%23%23%20%C3%89tapes%20de%20reproduction%0A%0A%0A%23%23%23%20R%C3%A9sultat%20attendu%0A%0A%0A%23%23%23%20R%C3%A9sultat%20obtenu%0A%0A)

Reproduisez le problème avec la démo ou un son de synthèse. Précisez la version, le système et l’architecture, X11 ou Wayland sous Linux, l’URL et le navigateur pour le site. Décrivez les étapes et les résultats attendu et obtenu. Retirez les clés, les données du profil et les conversations privées.

[Sécurité](SECURITY.md) · [Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Ideas](https://github.com/mr-lexus/babelhack/discussions/categories/ideas)

## Compilation et tests

Node.js 22.18+ · Rust stable · [Tauri 2](https://v2.tauri.app/start/prerequisites/) · [Configuration requise](PLATFORMS.md)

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

Conservez les deux fichiers de verrouillage. Compilez et lancez les tests avant de proposer une modification. Exécutez séparément les tests matériels et payants marqués `--ignored`. Les tests ordinaires doivent éviter tout enregistrement privé et tous frais d’API.

```sh
npm run format:check
npm run build
npx playwright install chromium webkit
npm test
cargo fmt --manifest-path src-tauri/Cargo.toml --check
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib
cargo clippy --locked --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings
```

Préservez l’ordre des phrases, l’original en cas d’échec et le délai maximal d’arrêt. Actualisez uniquement les lignes de sous-titres modifiées. Vérifiez les noms accessibles et la navigation au clavier.

[Architecture](ARCHITECTURE.md) · [Traduction en continu](LIVE_TRANSLATION.md) · [Zone de notification](TRAY.md) · [CI](../../.github/workflows/desktop.yml)

## Documentation

Mettez les pages à jour dans chaque dossier de langue. Utilisez les mêmes noms de fichiers et des liens relatifs dans chaque langue. Conservez les libellés russes des boutons dans les instructions.

```sh
node scripts/check-docs.mjs
```

[LANGUAGES](../../src/types.ts) · [docs/](../README.md) · [Site du projet](WEBSITE.md) · [Publier une version](RELEASING.md)

Les contributions sont sous licence [Apache-2.0](../../LICENSE). Conservez les licences et mentions des tiers. [NOTICE](../../NOTICE)

---

[Русский](../ru/CONTRIBUTING.md) · [English](../en/CONTRIBUTING.md) · [Українська](../uk/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · **Français** · [Español](../es/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Română](../ro/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [한국어](../ko/CONTRIBUTING.md) · [中文](../zh/CONTRIBUTING.md)
