# Babel Hack website

[← Documentation](README.md)

## Local preview

Run these commands from the repository root with Node.js 22+. The server builds the static files in `artifacts/pages/` at startup.

```sh
npm ci
node scripts/serve-website.mjs
```

[Preview](http://127.0.0.1:1431/babelhack/) · [Live site](https://mr-lexus.github.io/babelhack/en.html)

Edit `website/index.html` and `website/locales/*.json`. Each language needs metadata, control labels and four demo lines. The build escapes text and checks required fields. Rebuild a running preview with `node website/build.mjs`.

At the root, a saved preference takes priority over browser languages. Without JavaScript, the root page is Russian. Direct links such as `en.html` and `index.html` always select English and Russian respectively.

Playback uses a local English recording without translation APIs or audio capture. Subtitles default to the page language, or Russian on the English page. The selector only changes the demo subtitles.

## Checks and deployment

Local tests use installed Chrome and Playwright WebKit. They check languages against `LANGUAGES` in `src/types.ts`, playback, all 17 downloads, keyboard focus, metadata and pages without JavaScript. Layouts span 320–1440 px. Axe runs at 390 and 1440 px.

```sh
npx playwright install chromium webkit
npx playwright test --config=playwright.website.config.ts
npx prettier --check website/index.html website/styles.css website/site.js website/build.mjs website/locales website-tests scripts/serve-website.mjs playwright.website.config.ts
```

After a [desktop release](RELEASING.md), verify the packages, `SHA256SUMS.txt`, requirements and signatures. Update the version in `website/build.mjs` and URLs in `website-tests/landing.spec.ts`. Change `?v=` when CSS or JavaScript changes.

[Product website](../../.github/workflows/website.yml) · Pull requests run checks only. On `main`, GitHub Pages publishes the verified build. Test direct links, language selection, playback and downloads on the live site.

## Site assets

For the 1200 × 630 preview, edit `website-tests/social-card.html` and run `node website-tests/render-social-card.mjs`. If you rename `social-card-v3.png`, update the template and tests.

Capture only the app window with a demo profile. Show captions over a neutral image. Keep the desktop, other apps and personal details out of screenshots and videos.

- [ocean.mp3](../../website/assets/ocean.mp3) — A 14-second recording made with Sound. Cue times are in `site.js`.
- [app-overlay.png](../../website/assets/app-overlay.png), [app-session.png](../../website/assets/app-session.png), [app-settings.png](../../website/assets/app-settings.png) — Windows demo screenshots. Use `?overlay=1` for the subtitle window.
- [app-icon.svg](../../public/brand/app-icon.svg) → [website/assets/app-icon.svg](../../website/assets/app-icon.svg)
- [Onest](https://github.com/google/fonts/tree/main/ofl/onest) · [SIL Open Font License 1.1](../../website/assets/Onest-OFL.txt)

---

[Русский](../ru/WEBSITE.md) · **English** · [Українська](../uk/WEBSITE.md) · [Deutsch](../de/WEBSITE.md) · [Français](../fr/WEBSITE.md) · [Español](../es/WEBSITE.md) · [Português](../pt/WEBSITE.md) · [Italiano](../it/WEBSITE.md) · [Nederlands](../nl/WEBSITE.md) · [Polski](../pl/WEBSITE.md) · [Română](../ro/WEBSITE.md) · [日本語](../ja/WEBSITE.md) · [한국어](../ko/WEBSITE.md) · [中文](../zh/WEBSITE.md)
