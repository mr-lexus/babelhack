# Babel Hack のウェブサイト

[← ドキュメント](README.md)

## ローカルプレビュー

Node.js 22 以降を使用し、リポジトリのルートで以下を実行します。サーバーは起動時に `artifacts/pages/` に静的ファイルを生成します。

```sh
npm ci
node scripts/serve-website.mjs
```

[プレビュー](http://127.0.0.1:1431/babelhack/) · [公開サイト](https://mr-lexus.github.io/babelhack/ja.html)

`website/index.html` と `website/locales/*.json` を編集します。言語ごとにメタデータ、操作項目のラベル、デモのセリフ 4 行が必要です。ビルド時に文字をエスケープし、必須項目を確認します。起動中のプレビューは `node website/build.mjs` で更新します。

サイトのルートでは、保存した言語がブラウザーの言語より優先されます。JavaScript が無効な場合はロシア語で表示されます。`en.html` と `index.html` を直接開くと、それぞれ英語版とロシア語版が表示されます。

デモではローカルの英語音声を再生します。翻訳 API や音声キャプチャは使いません。字幕の初期設定はページの言語で、英語ページではロシア語です。言語選択で変わるのはデモの字幕だけです。

## テストと公開

ローカルではインストール済みの Chrome と Playwright の WebKit を使います。言語一覧を `src/types.ts` の `LANGUAGES` と照合し、再生、17 種類のダウンロード、キーボードフォーカス、メタデータ、JavaScript 無効時の表示を確認します。画面幅は 320～1440 px、Axe での検査は 390 px と 1440 px で行います。

```sh
npx playwright install chromium webkit
npx playwright test --config=playwright.website.config.ts
npx prettier --check website/index.html website/styles.css website/site.js website/build.mjs website/locales website-tests scripts/serve-website.mjs playwright.website.config.ts
```

[デスクトップ版の公開](RELEASING.md)後、パッケージ、`SHA256SUMS.txt`、動作要件、署名を確認します。`website/build.mjs` のバージョンと `website-tests/landing.spec.ts` の URL を更新します。CSS や JavaScript を変更した場合は `?v=` も更新します。

[Product website](../../.github/workflows/website.yml) · プルリクエストではチェックのみ実行します。GitHub Pages は `main` で検証されたビルドを公開します。公開サイトで直接リンク、言語選択、再生、ダウンロードを確認します。

## サイトの素材

1200 × 630 ピクセルのプレビュー画像を作成するには、`website-tests/social-card.html` を編集し、`node website-tests/render-social-card.mjs` を実行します。`social-card-v3.png` を改名した場合はテンプレートとテストも更新します。

デモ用のプロファイルを使い、アプリのウィンドウだけを撮影します。字幕の背景には無関係な情報のない画像を使います。スクリーンショットや動画にデスクトップ、他のアプリ、個人情報が映っていないことを確認してください。

- [ocean.mp3](../../website/assets/ocean.mp3) — Sound で作成した 14 秒の音声です。各セリフの開始時刻は `site.js` にあります。
- [app-overlay.png](../../website/assets/app-overlay.png), [app-session.png](../../website/assets/app-session.png), [app-settings.png](../../website/assets/app-settings.png) — Windows 版デモのスクリーンショットです。字幕ウィンドウには `?overlay=1` を使います。
- [app-icon.svg](../../public/brand/app-icon.svg) → [website/assets/app-icon.svg](../../website/assets/app-icon.svg)
- [Onest](https://github.com/google/fonts/tree/main/ofl/onest) · [SIL Open Font License 1.1](../../website/assets/Onest-OFL.txt)

---

[Русский](../ru/WEBSITE.md) · [English](../en/WEBSITE.md) · [Українська](../uk/WEBSITE.md) · [Deutsch](../de/WEBSITE.md) · [Français](../fr/WEBSITE.md) · [Español](../es/WEBSITE.md) · [Português](../pt/WEBSITE.md) · [Italiano](../it/WEBSITE.md) · [Nederlands](../nl/WEBSITE.md) · [Polski](../pl/WEBSITE.md) · [Română](../ro/WEBSITE.md) · **日本語** · [한국어](../ko/WEBSITE.md) · [中文](../zh/WEBSITE.md)
