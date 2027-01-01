# Website van Babel Hack

[← Documentatie](README.md)

## Lokale voorvertoning

Voer deze opdrachten uit in de hoofdmap van de repository met Node.js 22 of hoger. Bij het opstarten maakt de server de statische bestanden aan in `artifacts/pages/`.

```sh
npm ci
node scripts/serve-website.mjs
```

[Voorvertoning](http://127.0.0.1:1431/babelhack/) · [Gepubliceerde website](https://mr-lexus.github.io/babelhack/nl.html)

Bewerk `website/index.html` en `website/locales/*.json`. Elke taal vereist metadata, labels voor bedieningselementen en vier demozinnen. Tijdens het bouwen worden speciale tekens gecodeerd en verplichte velden gecontroleerd. Vernieuw een actieve voorvertoning met `node website/build.mjs`.

Op het hoofdadres heeft de opgeslagen taal voorrang op de browsertalen. Zonder JavaScript verschijnt de Russische pagina. De directe links `en.html` en `index.html` openen altijd de Engelse en de Russische versie.

De demo speelt een lokale Engelse opname af zonder audio op te nemen of vertaal-API’s te gebruiken. De ondertiteling volgt de paginataal, behalve op de Engelse pagina waar ze Russisch is. De keuzelijst wijzigt alleen de ondertiteling van de demo.

## Tests en publicatie

De lokale tests gebruiken de geïnstalleerde Chrome en WebKit van Playwright. Ze vergelijken de talen met `LANGUAGES` in `src/types.ts` en controleren het afspelen, alle 17 downloads, de toetsenbordfocus, metadata en pagina’s zonder JavaScript. De schermbreedtes lopen van 320 tot 1440 px. Axe draait bij 390 en 1440 px.

```sh
npx playwright install chromium webkit
npx playwright test --config=playwright.website.config.ts
npx prettier --check website/index.html website/styles.css website/site.js website/build.mjs website/locales website-tests scripts/serve-website.mjs playwright.website.config.ts
```

Controleer na [publicatie van de desktopversie](RELEASING.md) de pakketten, `SHA256SUMS.txt`, vereisten en handtekeningen. Werk de versie in `website/build.mjs` en de URL’s in `website-tests/landing.spec.ts` bij. Wijzig `?v=` bij aanpassingen aan CSS of JavaScript.

[Product website](../../.github/workflows/website.yml) · Bij pull requests worden alleen controles uitgevoerd. GitHub Pages publiceert de gecontroleerde versie vanuit `main`. Test directe links, taalkeuze, weergave en downloads op de gepubliceerde website.

## Websitebestanden

Bewerk voor de voorvertoning van 1200 × 630 pixels `website-tests/social-card.html` en voer `node website-tests/render-social-card.mjs` uit. Werk de sjabloon en tests bij als je `social-card-v3.png` hernoemt.

Leg alleen het appvenster met een demoprofiel vast. Gebruik een neutrale achtergrond voor de ondertitels. Zorg dat het bureaublad, andere apps en persoonlijke gegevens buiten beeld blijven in schermafbeeldingen en video's.

- [ocean.mp3](../../website/assets/ocean.mp3) — Opname van 14 seconden, gemaakt met Sound. De starttijden staan in `site.js`.
- [app-overlay.png](../../website/assets/app-overlay.png), [app-session.png](../../website/assets/app-session.png), [app-settings.png](../../website/assets/app-settings.png) — Schermafbeeldingen van de Windows-demo. Gebruik `?overlay=1` voor het ondertitelvenster.
- [app-icon.svg](../../public/brand/app-icon.svg) → [website/assets/app-icon.svg](../../website/assets/app-icon.svg)
- [Onest](https://github.com/google/fonts/tree/main/ofl/onest) · [SIL Open Font License 1.1](../../website/assets/Onest-OFL.txt)

---

[Русский](../ru/WEBSITE.md) · [English](../en/WEBSITE.md) · [Українська](../uk/WEBSITE.md) · [Deutsch](../de/WEBSITE.md) · [Français](../fr/WEBSITE.md) · [Español](../es/WEBSITE.md) · [Português](../pt/WEBSITE.md) · [Italiano](../it/WEBSITE.md) · **Nederlands** · [Polski](../pl/WEBSITE.md) · [Română](../ro/WEBSITE.md) · [日本語](../ja/WEBSITE.md) · [한국어](../ko/WEBSITE.md) · [中文](../zh/WEBSITE.md)
