# Sito di Babel Hack

[← Documentazione](README.md)

## Anteprima locale

Esegui questi comandi dalla radice del repository con Node.js 22 o successivo. All’avvio il server genera i file statici in `artifacts/pages/`.

```sh
npm ci
node scripts/serve-website.mjs
```

[Anteprima](http://127.0.0.1:1431/babelhack/) · [Sito pubblico](https://mr-lexus.github.io/babelhack/it.html)

Modifica `website/index.html` e `website/locales/*.json`. Servono metadati, etichette dei comandi e quattro battute della demo per ogni lingua. La compilazione gestisce i caratteri speciali e verifica i campi obbligatori. Aggiorna l’anteprima in esecuzione con `node website/build.mjs`.

Alla radice del sito, la lingua salvata ha la precedenza su quelle del browser. Senza JavaScript la pagina si apre in russo. I collegamenti diretti `en.html` e `index.html` aprono sempre le versioni inglese e russa rispettivamente.

La demo riproduce una registrazione locale in inglese senza acquisire audio né usare API di traduzione. I sottotitoli seguono la lingua della pagina, tranne in quella inglese dove sono in russo. Il selettore modifica solo i sottotitoli della demo.

## Test e pubblicazione

I test locali usano Chrome installato e WebKit di Playwright. Confrontano le lingue con `LANGUAGES` in `src/types.ts` e verificano riproduzione, 17 download, focus da tastiera, metadati e pagine senza JavaScript. Le larghezze vanno da 320 a 1440 px. Axe viene eseguito a 390 e 1440 px.

```sh
npx playwright install chromium webkit
npx playwright test --config=playwright.website.config.ts
npx prettier --check website/index.html website/styles.css website/site.js website/build.mjs website/locales website-tests scripts/serve-website.mjs playwright.website.config.ts
```

Dopo la [pubblicazione dell’app](RELEASING.md), verifica i pacchetti, `SHA256SUMS.txt`, i requisiti e le firme. Aggiorna la versione in `website/build.mjs` e gli URL in `website-tests/landing.spec.ts`. Cambia `?v=` quando modifichi CSS o JavaScript.

[Product website](../../.github/workflows/website.yml) · Le pull request eseguono solo i controlli. GitHub Pages pubblica la build verificata da `main`. Prova i collegamenti diretti, la scelta della lingua, la riproduzione e i download sul sito pubblico.

## Risorse del sito

Per l’anteprima da 1200 × 630 pixel, modifica `website-tests/social-card.html` ed esegui `node website-tests/render-social-card.mjs`. Se rinomini `social-card-v3.png`, aggiorna il modello e i test.

Acquisisci solo la finestra dell’app con un profilo dimostrativo. Usa uno sfondo neutro per i sottotitoli. Escludi dalle immagini e dai video il desktop, le altre app e i dati personali.

- [ocean.mp3](../../website/assets/ocean.mp3) — Registrazione di 14 secondi creata con Sound. I tempi di inizio delle battute sono in `site.js`.
- [app-overlay.png](../../website/assets/app-overlay.png), [app-session.png](../../website/assets/app-session.png), [app-settings.png](../../website/assets/app-settings.png) — Schermate della demo su Windows. Usa `?overlay=1` per la finestra dei sottotitoli.
- [app-icon.svg](../../public/brand/app-icon.svg) → [website/assets/app-icon.svg](../../website/assets/app-icon.svg)
- [Onest](https://github.com/google/fonts/tree/main/ofl/onest) · [SIL Open Font License 1.1](../../website/assets/Onest-OFL.txt)

---

[Русский](../ru/WEBSITE.md) · [English](../en/WEBSITE.md) · [Українська](../uk/WEBSITE.md) · [Deutsch](../de/WEBSITE.md) · [Français](../fr/WEBSITE.md) · [Español](../es/WEBSITE.md) · [Português](../pt/WEBSITE.md) · **Italiano** · [Nederlands](../nl/WEBSITE.md) · [Polski](../pl/WEBSITE.md) · [Română](../ro/WEBSITE.md) · [日本語](../ja/WEBSITE.md) · [한국어](../ko/WEBSITE.md) · [中文](../zh/WEBSITE.md)
