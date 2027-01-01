# Babel Hack-Website

[← Dokumentation](README.md)

## Lokale Vorschau

Führe die Befehle mit Node.js 22 oder neuer im Stammverzeichnis des Repositorys aus. Beim Start erzeugt der Server die statischen Dateien in `artifacts/pages/`.

```sh
npm ci
node scripts/serve-website.mjs
```

[Vorschau](http://127.0.0.1:1431/babelhack/) · [Öffentliche Website](https://mr-lexus.github.io/babelhack/de.html)

Bearbeite `website/index.html` und `website/locales/*.json`. Jede Sprache benötigt Metadaten, Beschriftungen der Bedienelemente und vier Demozeilen. Beim Erstellen werden Sonderzeichen maskiert und Pflichtfelder geprüft. Aktualisiere die laufende Vorschau mit `node website/build.mjs`.

Auf der Startseite hat die gespeicherte Sprache Vorrang vor den Browsersprachen. Ohne JavaScript erscheint die russische Seite. `en.html` und `index.html` öffnen direkt die englische bzw. russische Fassung.

Die Demo spielt eine lokale englische Aufnahme ohne Übersetzungs-API oder Audioaufnahme ab. Die Untertitel folgen der Seitensprache, auf der englischen Seite sind sie russisch. Die Auswahl ändert nur die Demo-Untertitel.

## Prüfungen und Bereitstellung

Die lokalen Tests nutzen das installierte Chrome und WebKit aus Playwright. Sie vergleichen die Sprachen mit `LANGUAGES` in `src/types.ts` und prüfen Wiedergabe, alle 17 Downloads, Tastaturfokus, Metadaten und Seiten ohne JavaScript. Die Breiten reichen von 320 bis 1440 px. Axe läuft bei 390 und 1440 px.

```sh
npx playwright install chromium webkit
npx playwright test --config=playwright.website.config.ts
npx prettier --check website/index.html website/styles.css website/site.js website/build.mjs website/locales website-tests scripts/serve-website.mjs playwright.website.config.ts
```

Prüfe nach einer [Desktop-Veröffentlichung](RELEASING.md) Pakete, `SHA256SUMS.txt`, Anforderungen und Signaturen. Aktualisiere die Version in `website/build.mjs` und die URLs in `website-tests/landing.spec.ts`. Ändere `?v=` bei Änderungen an CSS oder JavaScript.

[Product website](../../.github/workflows/website.yml) · Bei Pull Requests laufen nur Prüfungen. GitHub Pages veröffentlicht den geprüften Build aus `main`. Teste Direktlinks, Sprachauswahl, Wiedergabe und Downloads auf der öffentlichen Website.

## Medien und Schriften

Bearbeite für die Vorschau mit 1200 × 630 Pixeln `website-tests/social-card.html` und führe `node website-tests/render-social-card.mjs` aus. Passe nach dem Umbenennen von `social-card-v3.png` die Vorlage und Tests an.

Zeichnen Sie nur das App-Fenster mit einem Demoprofil auf. Verwenden Sie für Untertitel ein neutrales Hintergrundbild. Desktop, andere Programme und persönliche Daten dürfen auf Fotos und Videos nicht zu sehen sein.

- [ocean.mp3](../../website/assets/ocean.mp3) — 14 Sekunden lange Aufnahme aus Sound. Die Startzeiten stehen in `site.js`.
- [app-overlay.png](../../website/assets/app-overlay.png), [app-session.png](../../website/assets/app-session.png), [app-settings.png](../../website/assets/app-settings.png) — Bilder der Windows-Demo. Öffne das Untertitelfenster mit `?overlay=1`.
- [app-icon.svg](../../public/brand/app-icon.svg) → [website/assets/app-icon.svg](../../website/assets/app-icon.svg)
- [Onest](https://github.com/google/fonts/tree/main/ofl/onest) · [SIL Open Font License 1.1](../../website/assets/Onest-OFL.txt)

---

[Русский](../ru/WEBSITE.md) · [English](../en/WEBSITE.md) · [Українська](../uk/WEBSITE.md) · **Deutsch** · [Français](../fr/WEBSITE.md) · [Español](../es/WEBSITE.md) · [Português](../pt/WEBSITE.md) · [Italiano](../it/WEBSITE.md) · [Nederlands](../nl/WEBSITE.md) · [Polski](../pl/WEBSITE.md) · [Română](../ro/WEBSITE.md) · [日本語](../ja/WEBSITE.md) · [한국어](../ko/WEBSITE.md) · [中文](../zh/WEBSITE.md)
