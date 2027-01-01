# Сайт Babel Hack

[← Документація](README.md)

## Локальний запуск

Виконайте команди з кореня репозиторію з Node.js 22 або новішою версією. Під час запуску сервер збирає статичні файли в `artifacts/pages/`.

```sh
npm ci
node scripts/serve-website.mjs
```

[Локальна версія](http://127.0.0.1:1431/babelhack/) · [Опублікований сайт](https://mr-lexus.github.io/babelhack/uk.html)

Редагуйте `website/index.html` і `website/locales/*.json`. Для кожної мови потрібні метадані, підписи елементів керування й чотири репліки демо. Збирач екранує текст і перевіряє обов’язкові поля. На запущеному сервері оновіть збірку командою `node website/build.mjs`.

За кореневою адресою збережена мова має пріоритет над мовами браузера. Без JavaScript відкривається російська сторінка. Прямі посилання `en.html` та `index.html` завжди відкривають англійську й російську версії відповідно.

Програвач відтворює локальний запис англійською без захоплення звуку та звернень до API перекладу. Типово субтитри відповідають мові сторінки, для англійської сторінки вибрано російські. Перемикач змінює лише субтитри демо.

## Перевірки та публікація

Локальні тести використовують установлений Chrome і WebKit із Playwright. Вони звіряють мови з `LANGUAGES` у `src/types.ts`, перевіряють програвач, 17 варіантів завантаження, фокус клавіатури, метадані й сторінки без JavaScript. Діапазон ширини — 320–1440 пікселів. Axe запускається за ширини 390 і 1440 пікселів.

```sh
npx playwright install chromium webkit
npx playwright test --config=playwright.website.config.ts
npx prettier --check website/index.html website/styles.css website/site.js website/build.mjs website/locales website-tests scripts/serve-website.mjs playwright.website.config.ts
```

Після [випуску застосунку](RELEASING.md) перевірте пакунки, `SHA256SUMS.txt`, вимоги й підписи. Оновіть версію в `website/build.mjs` та адреси у `website-tests/landing.spec.ts`. Якщо змінюєте CSS чи JavaScript, оновіть `?v=`.

[Product website](../../.github/workflows/website.yml) · Для запитів на злиття виконуються лише перевірки. З `main` GitHub Pages публікує перевірену збірку. Перевірте прямі посилання, вибір мови, програвач і завантаження на опублікованому сайті.

## Ресурси сайту

Для обкладинки 1200 × 630 відредагуйте `website-tests/social-card.html` і виконайте `node website-tests/render-social-card.mjs`. Якщо перейменуєте `social-card-v3.png`, оновіть шаблон і тести.

Знімайте лише вікно програми з демонстраційним профілем. Для субтитрів використовуйте нейтральне тло. Перевірте, що на знімках і відео немає робочого столу, інших програм і особистих даних.

- [ocean.mp3](../../website/assets/ocean.mp3) — Запис тривалістю 14 секунд створено в Sound. Час початку реплік задано в `site.js`.
- [app-overlay.png](../../website/assets/app-overlay.png), [app-session.png](../../website/assets/app-session.png), [app-settings.png](../../website/assets/app-settings.png) — Знімки демо у Windows. Для вікна субтитрів використовуйте `?overlay=1`.
- [app-icon.svg](../../public/brand/app-icon.svg) → [website/assets/app-icon.svg](../../website/assets/app-icon.svg)
- [Onest](https://github.com/google/fonts/tree/main/ofl/onest) · [SIL Open Font License 1.1](../../website/assets/Onest-OFL.txt)

---

[Русский](../ru/WEBSITE.md) · [English](../en/WEBSITE.md) · **Українська** · [Deutsch](../de/WEBSITE.md) · [Français](../fr/WEBSITE.md) · [Español](../es/WEBSITE.md) · [Português](../pt/WEBSITE.md) · [Italiano](../it/WEBSITE.md) · [Nederlands](../nl/WEBSITE.md) · [Polski](../pl/WEBSITE.md) · [Română](../ro/WEBSITE.md) · [日本語](../ja/WEBSITE.md) · [한국어](../ko/WEBSITE.md) · [中文](../zh/WEBSITE.md)
