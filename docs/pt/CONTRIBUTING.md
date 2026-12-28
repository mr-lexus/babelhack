# Como contribuir · Babel Hack

[← Documentação](README.md)

## [Relatar um erro](https://github.com/mr-lexus/babelhack/issues/new?body=%23%23%23%20Vers%C3%A3o%2C%20sistema%20e%20arquitetura%0A%0A%0A%23%23%23%20Etapas%20para%20reproduzir%0A%0A%0A%23%23%23%20Resultado%20esperado%0A%0A%0A%23%23%23%20Resultado%20obtido%0A%0A)

Reproduza o problema com a demonstração ou áudio sintético. Informe a versão, o sistema e a arquitetura, X11 ou Wayland no Linux e o endereço e o navegador para o site. Descreva as etapas e os resultados esperado e real. Remova chaves, dados do perfil e conversas privadas.

[Segurança](SECURITY.md) · [Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Ideas](https://github.com/mr-lexus/babelhack/discussions/categories/ideas)

## Compilação e testes

Node.js 22.18+ · Rust stable · [Tauri 2](https://v2.tauri.app/start/prerequisites/) · [Requisitos do sistema](PLATFORMS.md)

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

Mantenha os dois arquivos de bloqueio. Compile e execute os testes antes de enviar alterações. Execute separadamente os testes de hardware e os pagos com `--ignored`. Os testes comuns devem evitar gravações particulares e cobranças de API.

```sh
npm run format:check
npm run build
npx playwright install chromium webkit
npm test
cargo fmt --manifest-path src-tauri/Cargo.toml --check
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib
cargo clippy --locked --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings
```

Mantenha a ordem das frases, o original em caso de falha na tradução e o limite de tempo para encerrar. Atualize apenas as linhas de legenda alteradas. Verifique os nomes acessíveis e os controles de teclado.

[Arquitetura](ARCHITECTURE.md) · [Tradução em tempo real](LIVE_TRANSLATION.md) · [Bandeja do sistema](TRAY.md) · [CI](../../.github/workflows/desktop.yml)

## Documentação

Atualize as páginas em todas as pastas de idiomas. Use os mesmos nomes de arquivos e links relativos dentro de cada idioma. Mantenha os rótulos dos botões em russo nas instruções.

```sh
node scripts/check-docs.mjs
```

[LANGUAGES](../../src/types.ts) · [docs/](../README.md) · [Site do projeto](WEBSITE.md) · [Publicar uma versão](RELEASING.md)

As contribuições usam a licença [Apache-2.0](../../LICENSE). Preserve as licenças e os avisos de terceiros. [NOTICE](../../NOTICE)

---

[Русский](../ru/CONTRIBUTING.md) · [English](../en/CONTRIBUTING.md) · [Українська](../uk/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · **Português** · [Italiano](../it/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Română](../ro/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [한국어](../ko/CONTRIBUTING.md) · [中文](../zh/CONTRIBUTING.md)
