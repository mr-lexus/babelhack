# Cómo contribuir · Babel Hack

[← Documentación](README.md)

## [Informar de un error](https://github.com/mr-lexus/babelhack/issues/new?body=%23%23%23%20Versi%C3%B3n%2C%20sistema%20y%20arquitectura%0A%0A%0A%23%23%23%20Pasos%20para%20reproducir%20el%20problema%0A%0A%0A%23%23%23%20Resultado%20esperado%0A%0A%0A%23%23%23%20Resultado%20obtenido%0A%0A)

Reproduce el problema con la demo o audio sintético. Indica versión, sistema y arquitectura, X11 o Wayland en Linux y la URL y el navegador para el sitio. Describe los pasos y los resultados esperado y real. Elimina las claves, los datos del perfil y las conversaciones privadas.

[Seguridad](SECURITY.md) · [Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Ideas](https://github.com/mr-lexus/babelhack/discussions/categories/ideas)

## Compilación y pruebas

Node.js 22.18+ · Rust stable · [Tauri 2](https://v2.tauri.app/start/prerequisites/) · [Requisitos del sistema](PLATFORMS.md)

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

- Interfaz · `npm run dev` → [http://127.0.0.1:1430](http://127.0.0.1:1430)
- Windows / macOS / Linux · `npm run build:desktop`
- [app-icon.svg](../../public/brand/app-icon.svg) → `npm run icons`

## Pull request

Conserva ambos archivos de bloqueo. Compila y ejecuta las pruebas antes de enviar cambios. Ejecuta por separado las pruebas de hardware y de pago con `--ignored`. Las pruebas habituales deben evitar grabaciones privadas y gastos de API.

```sh
npm run format:check
npm run build
npx playwright install chromium webkit
npm test
cargo fmt --manifest-path src-tauri/Cargo.toml --check
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib
cargo clippy --locked --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings
```

Respeta el orden de las frases, conserva el original si falla la traducción y limita el tiempo de cierre. Actualiza solo las líneas de subtítulos que cambien. Comprueba los nombres accesibles y el control por teclado.

[Arquitectura](ARCHITECTURE.md) · [Traducción en tiempo real](LIVE_TRANSLATION.md) · [Bandeja del sistema](TRAY.md) · [CI](../../.github/workflows/desktop.yml)

## Documentación

Actualiza las páginas en todas las carpetas de idiomas. Usa los mismos nombres de archivo y enlaces relativos dentro de cada idioma. Conserva los nombres de los botones en ruso en las instrucciones.

```sh
node scripts/check-docs.mjs
```

[LANGUAGES](../../src/types.ts) · [docs/](../README.md) · [Sitio web del proyecto](WEBSITE.md) · [Publicar una versión](RELEASING.md)

Las contribuciones se distribuyen bajo [Apache-2.0](../../LICENSE). Conserva las licencias y los avisos de terceros. [NOTICE](../../NOTICE)

---

[Русский](../ru/CONTRIBUTING.md) · [English](../en/CONTRIBUTING.md) · [Українська](../uk/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · **Español** · [Português](../pt/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Română](../ro/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [한국어](../ko/CONTRIBUTING.md) · [中文](../zh/CONTRIBUTING.md)
