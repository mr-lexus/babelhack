# 開発への参加 · Babel Hack

[← ドキュメント](README.md)

## [不具合を報告](https://github.com/mr-lexus/babelhack/issues/new?body=%23%23%23%20%E3%83%90%E3%83%BC%E3%82%B8%E3%83%A7%E3%83%B3%E3%80%81OS%E3%80%81%E3%82%A2%E3%83%BC%E3%82%AD%E3%83%86%E3%82%AF%E3%83%81%E3%83%A3%0A%0A%0A%23%23%23%20%E5%86%8D%E7%8F%BE%E6%89%8B%E9%A0%86%0A%0A%0A%23%23%23%20%E6%9C%9F%E5%BE%85%E3%81%97%E3%81%9F%E7%B5%90%E6%9E%9C%0A%0A%0A%23%23%23%20%E5%AE%9F%E9%9A%9B%E3%81%AE%E7%B5%90%E6%9E%9C%0A%0A)

デモまたは合成音声で問題を再現してください。バージョン、OS、アーキテクチャを記載し、Linux では X11 か Wayland か、サイトでは URL とブラウザーも示します。手順、期待した結果、実際の結果を記載します。キー、プロファイル情報、私的な会話は除いてください。

[セキュリティ](SECURITY.md) · [Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Ideas](https://github.com/mr-lexus/babelhack/discussions/categories/ideas)

## ビルドとテスト

Node.js 22.18+ · Rust stable · [Tauri 2](https://v2.tauri.app/start/prerequisites/) · [システム要件](PLATFORMS.md)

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

- 画面紹介 · `npm run dev` → [http://127.0.0.1:1430](http://127.0.0.1:1430)
- Windows / macOS / Linux · `npm run build:desktop`
- [app-icon.svg](../../public/brand/app-icon.svg) → `npm run icons`

## Pull request

両方のロックファイルを保持します。プルリクエストの前にビルドとテストを実行してください。ハードウェアを使うテストや有料テストは `--ignored` で別途実行します。通常のテストでは私的な音声を録音せず、API 料金も発生しないようにします。

```sh
npm run format:check
npm run build
npx playwright install chromium webkit
npm test
cargo fmt --manifest-path src-tauri/Cargo.toml --check
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib
cargo clippy --locked --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings
```

文の順序と翻訳失敗時の原文を保ち、終了処理には制限時間を設けます。変更のある字幕行だけを更新します。アクセシブルな名前とキーボード操作を確認してください。

[アーキテクチャ](ARCHITECTURE.md) · [ストリーミング翻訳](LIVE_TRANSLATION.md) · [システムトレイ](TRAY.md) · [CI](../../.github/workflows/desktop.yml)

## ドキュメント

全言語のフォルダーでページを更新します。ファイル名をそろえ、同じ言語のページには相対リンクを使います。手順にはロシア語のボタン名を残してください。

```sh
node scripts/check-docs.mjs
```

[LANGUAGES](../../src/types.ts) · [docs/](../README.md) · [公式サイトの開発](WEBSITE.md) · [リリース手順](RELEASING.md)

貢献には [Apache-2.0](../../LICENSE) が適用されます。第三者のライセンスと通知を残してください。 [NOTICE](../../NOTICE)

---

[Русский](../ru/CONTRIBUTING.md) · [English](../en/CONTRIBUTING.md) · [Українська](../uk/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Română](../ro/CONTRIBUTING.md) · **日本語** · [한국어](../ko/CONTRIBUTING.md) · [中文](../zh/CONTRIBUTING.md)
