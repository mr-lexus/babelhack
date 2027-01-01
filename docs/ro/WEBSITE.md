# Site-ul Babel Hack

[← Documentație](README.md)

## Previzualizare locală

Rulează comenzile din rădăcina depozitului cu Node.js 22 sau o versiune mai nouă. La pornire, serverul generează fișierele statice în `artifacts/pages/`.

```sh
npm ci
node scripts/serve-website.mjs
```

[Previzualizare](http://127.0.0.1:1431/babelhack/) · [Site public](https://mr-lexus.github.io/babelhack/ro.html)

Editează `website/index.html` și `website/locales/*.json`. Pentru fiecare limbă sunt necesare metadate, etichete pentru comenzi și patru replici ale demonstrației. La generare se codifică caracterele speciale și se verifică toate câmpurile obligatorii. Actualizează previzualizarea activă cu `node website/build.mjs`.

La adresa principală, limba salvată are prioritate față de limbile browserului. Fără JavaScript, pagina se deschide în rusă. Linkurile directe `en.html` și `index.html` deschid întotdeauna versiunile în engleză, respectiv rusă.

Demonstrația redă o înregistrare locală în engleză, fără captură audio sau apeluri la API-uri de traducere. Subtitrările urmează limba paginii, cu excepția paginii în engleză, unde apar în rusă. Selectorul schimbă doar subtitrările demonstrației.

## Teste și publicare

Testele locale folosesc Chrome instalat și WebKit din Playwright. Compară limbile cu `LANGUAGES` din `src/types.ts` și verifică redarea, cele 17 descărcări, focalizarea cu tastatura, metadatele și paginile fără JavaScript. Lățimile variază între 320 și 1440 px. Axe rulează la 390 și 1440 px.

```sh
npx playwright install chromium webkit
npx playwright test --config=playwright.website.config.ts
npx prettier --check website/index.html website/styles.css website/site.js website/build.mjs website/locales website-tests scripts/serve-website.mjs playwright.website.config.ts
```

După [publicarea aplicației](RELEASING.md), verifică pachetele, `SHA256SUMS.txt`, cerințele și semnăturile. Actualizează versiunea în `website/build.mjs` și adresele URL în `website-tests/landing.spec.ts`. Schimbă `?v=` când modifici CSS sau JavaScript.

[Product website](../../.github/workflows/website.yml) · Cererile de integrare rulează doar verificările. GitHub Pages publică versiunea verificată din `main`. Testează linkurile directe, selectarea limbii, redarea și descărcările pe site-ul public.

## Resursele site-ului

Pentru previzualizarea de 1200 × 630 pixeli, editează `website-tests/social-card.html` și rulează `node website-tests/render-social-card.mjs`. Dacă redenumești `social-card-v3.png`, actualizează șablonul și testele.

Capturează doar fereastra aplicației cu un profil demonstrativ. Alege un fundal neutru pentru subtitrări. Asigură-te că în capturi și videoclipuri nu apar desktopul, alte programe sau date personale.

- [ocean.mp3](../../website/assets/ocean.mp3) — Înregistrare de 14 secunde creată cu Sound. Momentele de început ale replicilor sunt în `site.js`.
- [app-overlay.png](../../website/assets/app-overlay.png), [app-session.png](../../website/assets/app-session.png), [app-settings.png](../../website/assets/app-settings.png) — Capturi de ecran ale demonstrației pe Windows. Folosește `?overlay=1` pentru fereastra de subtitrări.
- [app-icon.svg](../../public/brand/app-icon.svg) → [website/assets/app-icon.svg](../../website/assets/app-icon.svg)
- [Onest](https://github.com/google/fonts/tree/main/ofl/onest) · [SIL Open Font License 1.1](../../website/assets/Onest-OFL.txt)

---

[Русский](../ru/WEBSITE.md) · [English](../en/WEBSITE.md) · [Українська](../uk/WEBSITE.md) · [Deutsch](../de/WEBSITE.md) · [Français](../fr/WEBSITE.md) · [Español](../es/WEBSITE.md) · [Português](../pt/WEBSITE.md) · [Italiano](../it/WEBSITE.md) · [Nederlands](../nl/WEBSITE.md) · [Polski](../pl/WEBSITE.md) · **Română** · [日本語](../ja/WEBSITE.md) · [한국어](../ko/WEBSITE.md) · [中文](../zh/WEBSITE.md)
