# Сайт Babel Hack

[← Документация](README.md)

## Локальный запуск

Выполните команды в корне репозитория с Node.js 22 или новее. При запуске сервер собирает статические файлы в `artifacts/pages/`.

```sh
npm ci
node scripts/serve-website.mjs
```

[Локальная версия](http://127.0.0.1:1431/babelhack/) · [Опубликованный сайт](https://mr-lexus.github.io/babelhack/index.html)

Редактируйте `website/index.html` и `website/locales/*.json`. Для каждого языка нужны метаданные, подписи элементов управления и четыре реплики демо. Сборщик экранирует текст и проверяет обязательные поля. На работающем сервере обновите сборку командой `node website/build.mjs`.

По корневому адресу сохранённый язык имеет приоритет над языками браузера. Без JavaScript открывается русская страница. Прямые ссылки `en.html` и `index.html` всегда открывают английскую и русскую версии соответственно.

Плеер воспроизводит местную запись на английском без захвата звука и обращения к API перевода. Субтитры по умолчанию совпадают с языком страницы, для английской страницы выбраны русские. Переключатель меняет только субтитры демо.

## Проверки и публикация

Локальные тесты используют установленный Chrome и WebKit из Playwright. Они сверяют языки с `LANGUAGES` в `src/types.ts`, проверяют плеер, 17 вариантов загрузки, управление фокусом с клавиатуры, метаданные и страницы без JavaScript. Диапазон ширины — 320–1440 пикселей. Axe запускается при ширине 390 и 1440 пикселей.

```sh
npx playwright install chromium webkit
npx playwright test --config=playwright.website.config.ts
npx prettier --check website/index.html website/styles.css website/site.js website/build.mjs website/locales website-tests scripts/serve-website.mjs playwright.website.config.ts
```

После [выпуска приложения](RELEASING.md) проверьте пакеты, `SHA256SUMS.txt`, требования и подписи. Обновите версию в `website/build.mjs` и адреса в `website-tests/landing.spec.ts`. При изменениях CSS или JavaScript обновите `?v=`.

[Product website](../../.github/workflows/website.yml) · Для запросов на слияние запускаются только проверки. Из `main` GitHub Pages публикует проверенную сборку. Проверьте прямые ссылки, выбор языка, плеер и загрузки на опубликованном сайте.

## Ресурсы сайта

Для обложки 1200 × 630 отредактируйте `website-tests/social-card.html` и выполните `node website-tests/render-social-card.mjs`. Если переименуете `social-card-v3.png`, обновите шаблон и тесты.

Снимайте только окно приложения с демонстрационным профилем. Для субтитров используйте нейтральное изображение. Проверьте, что на снимках и видео нет рабочего стола, других программ и личных данных.

- [ocean.mp3](../../website/assets/ocean.mp3) — Запись длиной 14 секунд создана в Sound. Время начала реплик задано в `site.js`.
- [app-overlay.png](../../website/assets/app-overlay.png), [app-session.png](../../website/assets/app-session.png), [app-settings.png](../../website/assets/app-settings.png) — Снимки демо под Windows. Для окна субтитров используйте `?overlay=1`.
- [app-icon.svg](../../public/brand/app-icon.svg) → [website/assets/app-icon.svg](../../website/assets/app-icon.svg)
- [Onest](https://github.com/google/fonts/tree/main/ofl/onest) · [SIL Open Font License 1.1](../../website/assets/Onest-OFL.txt)

---

**Русский** · [English](../en/WEBSITE.md) · [Українська](../uk/WEBSITE.md) · [Deutsch](../de/WEBSITE.md) · [Français](../fr/WEBSITE.md) · [Español](../es/WEBSITE.md) · [Português](../pt/WEBSITE.md) · [Italiano](../it/WEBSITE.md) · [Nederlands](../nl/WEBSITE.md) · [Polski](../pl/WEBSITE.md) · [Română](../ro/WEBSITE.md) · [日本語](../ja/WEBSITE.md) · [한국어](../ko/WEBSITE.md) · [中文](../zh/WEBSITE.md)
