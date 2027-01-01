# Babel Hack 网站

[← 文档](README.md)

## 本地预览

使用 Node.js 22 或更高版本，在仓库根目录执行以下命令。服务器启动时会在 `artifacts/pages/` 生成静态文件。

```sh
npm ci
node scripts/serve-website.mjs
```

[本地预览](http://127.0.0.1:1431/babelhack/) · [线上网站](https://mr-lexus.github.io/babelhack/zh.html)

编辑 `website/index.html` 和 `website/locales/*.json`。每种语言都需要元数据、控件标签和四句演示台词。构建脚本会转义特殊字符并检查必填字段。服务器运行期间可执行 `node website/build.mjs` 刷新预览。

访问网站根路径时，已保存的语言偏好优先于浏览器语言。禁用 JavaScript 后默认显示俄语页面。直接访问 `en.html` 和 `index.html` 时分别显示英语版和俄语版。

演示播放本地英语录音，无需采集音频或调用翻译 API。字幕默认使用页面语言，英语页面则默认显示俄语字幕。切换字幕仅影响演示内容。

## 测试与部署

本地测试使用已安装的 Chrome 和 Playwright 的 WebKit。测试对照 `src/types.ts` 中的 `LANGUAGES` 检查语言列表，并验证播放、17 个下载选项、键盘焦点、元数据和禁用 JavaScript 后的页面。测试宽度为 320 至 1440 像素。Axe 在 390 和 1440 像素宽度下运行。

```sh
npx playwright install chromium webkit
npx playwright test --config=playwright.website.config.ts
npx prettier --check website/index.html website/styles.css website/site.js website/build.mjs website/locales website-tests scripts/serve-website.mjs playwright.website.config.ts
```

[发布桌面版](RELEASING.md)后，核对软件包、`SHA256SUMS.txt`、系统要求和签名。更新 `website/build.mjs` 中的版本和 `website-tests/landing.spec.ts` 中的网址。修改 CSS 或 JavaScript 后也要更新 `?v=`。

[Product website](../../.github/workflows/website.yml) · 拉取请求只运行检查。GitHub Pages 从 `main` 发布通过验证的构建。请在线上网站测试直接链接、语言选择、播放和下载。

## 网站资源

制作 1200 × 630 像素的预览图时，编辑 `website-tests/social-card.html` 并运行 `node website-tests/render-social-card.mjs`。如果重命名 `social-card-v3.png`，请同步更新模板和测试。

使用演示配置，只截取应用窗口。为字幕单独准备干净的背景图片。检查截图和视频，确保其中没有桌面、其他应用或个人信息。

- [ocean.mp3](../../website/assets/ocean.mp3) — 使用 Sound 制作的 14 秒录音。每句台词的开始时间在 `site.js` 中设置。
- [app-overlay.png](../../website/assets/app-overlay.png), [app-session.png](../../website/assets/app-session.png), [app-settings.png](../../website/assets/app-settings.png) — Windows 版演示截图。使用 `?overlay=1` 打开字幕窗口。
- [app-icon.svg](../../public/brand/app-icon.svg) → [website/assets/app-icon.svg](../../website/assets/app-icon.svg)
- [Onest](https://github.com/google/fonts/tree/main/ofl/onest) · [SIL Open Font License 1.1](../../website/assets/Onest-OFL.txt)

---

[Русский](../ru/WEBSITE.md) · [English](../en/WEBSITE.md) · [Українська](../uk/WEBSITE.md) · [Deutsch](../de/WEBSITE.md) · [Français](../fr/WEBSITE.md) · [Español](../es/WEBSITE.md) · [Português](../pt/WEBSITE.md) · [Italiano](../it/WEBSITE.md) · [Nederlands](../nl/WEBSITE.md) · [Polski](../pl/WEBSITE.md) · [Română](../ro/WEBSITE.md) · [日本語](../ja/WEBSITE.md) · [한국어](../ko/WEBSITE.md) · **中文**
