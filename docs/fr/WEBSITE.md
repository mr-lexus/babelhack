# Site de Babel Hack

[← Documentation](README.md)

## Aperçu local

Exécutez ces commandes à la racine du dépôt avec Node.js 22 ou une version ultérieure. Au démarrage, le serveur génère les fichiers statiques dans `artifacts/pages/`.

```sh
npm ci
node scripts/serve-website.mjs
```

[Aperçu](http://127.0.0.1:1431/babelhack/) · [Site en ligne](https://mr-lexus.github.io/babelhack/fr.html)

Modifiez `website/index.html` et `website/locales/*.json`. Chaque langue nécessite des métadonnées, des libellés de commandes et quatre répliques de démonstration. La compilation échappe les caractères spéciaux et vérifie les champs obligatoires. Pour actualiser un aperçu en cours, exécutez `node website/build.mjs`.

À la racine du site, la préférence enregistrée prime sur les langues du navigateur. Sans JavaScript, la page s’ouvre en russe. Les liens directs `en.html` et `index.html` ouvrent toujours les versions anglaise et russe respectivement.

La démo lit un enregistrement local en anglais sans capture audio ni API de traduction. Les sous-titres suivent la langue de la page, sauf sur la page anglaise où ils sont en russe. Le sélecteur modifie uniquement les sous-titres de la démo.

## Vérifications et déploiement

Les tests locaux utilisent Chrome installé et WebKit de Playwright. Ils comparent les langues à `LANGUAGES` dans `src/types.ts` et vérifient la lecture, les 17 téléchargements, le focus clavier, les métadonnées et les pages sans JavaScript. Les largeurs vont de 320 à 1440 px. Axe analyse les pages à 390 et 1440 px.

```sh
npx playwright install chromium webkit
npx playwright test --config=playwright.website.config.ts
npx prettier --check website/index.html website/styles.css website/site.js website/build.mjs website/locales website-tests scripts/serve-website.mjs playwright.website.config.ts
```

Après la [publication de l’application](RELEASING.md), vérifiez les paquets, `SHA256SUMS.txt`, les prérequis et les signatures. Actualisez la version dans `website/build.mjs` et les URL dans `website-tests/landing.spec.ts`. Changez `?v=` après toute modification du CSS ou du JavaScript.

[Product website](../../.github/workflows/website.yml) · Les demandes de fusion lancent uniquement les vérifications. GitHub Pages publie le site vérifié depuis `main`. Testez les liens directs, la sélection de langue, la lecture et les téléchargements sur le site en ligne.

## Ressources du site

Pour l’aperçu de 1200 × 630 pixels, modifiez `website-tests/social-card.html` et exécutez `node website-tests/render-social-card.mjs`. Si vous renommez `social-card-v3.png`, actualisez le modèle et les tests.

Capturez uniquement la fenêtre de l’application avec un profil de démonstration. Placez les sous-titres sur un fond neutre. Vérifiez que le bureau, les autres applications et les données personnelles sont absents des captures et des vidéos.

- [ocean.mp3](../../website/assets/ocean.mp3) — Enregistrement de 14 secondes créé avec Sound. Les repères temporels sont dans `site.js`.
- [app-overlay.png](../../website/assets/app-overlay.png), [app-session.png](../../website/assets/app-session.png), [app-settings.png](../../website/assets/app-settings.png) — Captures de la démo sous Windows. Utilisez `?overlay=1` pour la fenêtre de sous-titres.
- [app-icon.svg](../../public/brand/app-icon.svg) → [website/assets/app-icon.svg](../../website/assets/app-icon.svg)
- [Onest](https://github.com/google/fonts/tree/main/ofl/onest) · [SIL Open Font License 1.1](../../website/assets/Onest-OFL.txt)

---

[Русский](../ru/WEBSITE.md) · [English](../en/WEBSITE.md) · [Українська](../uk/WEBSITE.md) · [Deutsch](../de/WEBSITE.md) · **Français** · [Español](../es/WEBSITE.md) · [Português](../pt/WEBSITE.md) · [Italiano](../it/WEBSITE.md) · [Nederlands](../nl/WEBSITE.md) · [Polski](../pl/WEBSITE.md) · [Română](../ro/WEBSITE.md) · [日本語](../ja/WEBSITE.md) · [한국어](../ko/WEBSITE.md) · [中文](../zh/WEBSITE.md)
