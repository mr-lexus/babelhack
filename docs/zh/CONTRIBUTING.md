# 参与贡献 · Babel Hack

[← 文档](README.md)

## [报告问题](https://github.com/mr-lexus/babelhack/issues/new?body=%23%23%23%20%E7%89%88%E6%9C%AC%E3%80%81%E6%93%8D%E4%BD%9C%E7%B3%BB%E7%BB%9F%E4%B8%8E%E6%9E%B6%E6%9E%84%0A%0A%0A%23%23%23%20%E5%A4%8D%E7%8E%B0%E6%AD%A5%E9%AA%A4%0A%0A%0A%23%23%23%20%E9%A2%84%E6%9C%9F%E7%BB%93%E6%9E%9C%0A%0A%0A%23%23%23%20%E5%AE%9E%E9%99%85%E7%BB%93%E6%9E%9C%0A%0A)

请用演示或合成音频复现问题。注明版本、操作系统和架构。Linux 用户请注明 X11 或 Wayland，网站问题请提供网址和浏览器。写明步骤、预期结果和实际结果。移除密钥、用户配置和私人对话。

[安全说明](SECURITY.md) · [Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Ideas](https://github.com/mr-lexus/babelhack/discussions/categories/ideas)

## 构建与测试

Node.js 22.18+ · Rust stable · [Tauri 2](https://v2.tauri.app/start/prerequisites/) · [系统要求](PLATFORMS.md)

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

- 应用界面 · `npm run dev` → [http://127.0.0.1:1430](http://127.0.0.1:1430)
- Windows / macOS / Linux · `npm run build:desktop`
- [app-icon.svg](../../public/brand/app-icon.svg) → `npm run icons`

## Pull request

保留两个依赖锁定文件。提交拉取请求前请构建并运行测试。硬件测试和付费测试请用 `--ignored` 单独运行。常规测试不得录制私人音频或产生 API 费用。

```sh
npm run format:check
npm run build
npx playwright install chromium webkit
npm test
cargo fmt --manifest-path src-tauri/Cargo.toml --check
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib
cargo clippy --locked --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings
```

保持语句顺序，翻译失败时保留原文，并限制退出等待时间。仅更新有变化的字幕行。检查无障碍名称和键盘操作。

[系统架构](ARCHITECTURE.md) · [流式翻译](LIVE_TRANSLATION.md) · [系统托盘](TRAY.md) · [CI](../../.github/workflows/desktop.yml)

## 文档

请同步更新所有语言目录中的页面。各语言使用相同的文件名，语言目录内使用相对链接。操作说明中请保留俄语按钮名称。

```sh
node scripts/check-docs.mjs
```

[LANGUAGES](../../src/types.ts) · [docs/](../README.md) · [项目网站](WEBSITE.md) · [发布版本](RELEASING.md)

贡献遵循 [Apache-2.0](../../LICENSE) 许可。请保留第三方许可证和声明。 [NOTICE](../../NOTICE)

---

[Русский](../ru/CONTRIBUTING.md) · [English](../en/CONTRIBUTING.md) · [Українська](../uk/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Română](../ro/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [한국어](../ko/CONTRIBUTING.md) · **中文**
