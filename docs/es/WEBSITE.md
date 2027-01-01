# Sitio web de Babel Hack

[← Documentación](README.md)

## Vista previa local

Ejecuta estos comandos desde la raíz del repositorio con Node.js 22 o posterior. Al iniciarse, el servidor genera los archivos estáticos en `artifacts/pages/`.

```sh
npm ci
node scripts/serve-website.mjs
```

[Vista previa](http://127.0.0.1:1431/babelhack/) · [Sitio publicado](https://mr-lexus.github.io/babelhack/es.html)

Edita `website/index.html` y `website/locales/*.json`. Cada idioma necesita metadatos, etiquetas de los controles y cuatro frases para la demo. La compilación escapa los caracteres especiales y comprueba los campos obligatorios. Actualiza la vista previa en curso con `node website/build.mjs`.

En la raíz del sitio, el idioma guardado tiene prioridad sobre los del navegador. Sin JavaScript se abre la página en ruso. Los enlaces directos `en.html` e `index.html` abren siempre las versiones en inglés y ruso, respectivamente.

La demo reproduce una grabación local en inglés sin captura de audio ni API de traducción. Los subtítulos siguen el idioma de la página, salvo en la inglesa, donde aparecen en ruso. El selector solo cambia los subtítulos de la demo.

## Pruebas y despliegue

Las pruebas locales usan el Chrome instalado y WebKit de Playwright. Comparan los idiomas con `LANGUAGES` en `src/types.ts` y comprueban la reproducción, las 17 descargas, el foco del teclado, los metadatos y las páginas sin JavaScript. Los anchos van de 320 a 1440 px. Axe se ejecuta a 390 y 1440 px.

```sh
npx playwright install chromium webkit
npx playwright test --config=playwright.website.config.ts
npx prettier --check website/index.html website/styles.css website/site.js website/build.mjs website/locales website-tests scripts/serve-website.mjs playwright.website.config.ts
```

Tras [publicar la aplicación](RELEASING.md), verifica los paquetes, `SHA256SUMS.txt`, los requisitos y las firmas. Actualiza la versión en `website/build.mjs` y las URL en `website-tests/landing.spec.ts`. Cambia `?v=` al modificar CSS o JavaScript.

[Product website](../../.github/workflows/website.yml) · Las solicitudes de incorporación solo ejecutan comprobaciones. GitHub Pages publica la compilación verificada desde `main`. Prueba los enlaces directos, la selección de idioma, la reproducción y las descargas en el sitio publicado.

## Recursos del sitio

Para la vista previa de 1200 × 630 píxeles, edita `website-tests/social-card.html` y ejecuta `node website-tests/render-social-card.mjs`. Si cambias el nombre de `social-card-v3.png`, actualiza la plantilla y las pruebas.

Captura solo la ventana de la aplicación con un perfil de demostración. Usa una imagen neutra como fondo de los subtítulos. Evita que el escritorio, otros programas o datos personales aparezcan en las capturas y vídeos.

- [ocean.mp3](../../website/assets/ocean.mp3) — Grabación de 14 segundos creada con Sound. Las marcas de tiempo están en `site.js`.
- [app-overlay.png](../../website/assets/app-overlay.png), [app-session.png](../../website/assets/app-session.png), [app-settings.png](../../website/assets/app-settings.png) — Capturas de la demo en Windows. Usa `?overlay=1` para la ventana de subtítulos.
- [app-icon.svg](../../public/brand/app-icon.svg) → [website/assets/app-icon.svg](../../website/assets/app-icon.svg)
- [Onest](https://github.com/google/fonts/tree/main/ofl/onest) · [SIL Open Font License 1.1](../../website/assets/Onest-OFL.txt)

---

[Русский](../ru/WEBSITE.md) · [English](../en/WEBSITE.md) · [Українська](../uk/WEBSITE.md) · [Deutsch](../de/WEBSITE.md) · [Français](../fr/WEBSITE.md) · **Español** · [Português](../pt/WEBSITE.md) · [Italiano](../it/WEBSITE.md) · [Nederlands](../nl/WEBSITE.md) · [Polski](../pl/WEBSITE.md) · [Română](../ro/WEBSITE.md) · [日本語](../ja/WEBSITE.md) · [한국어](../ko/WEBSITE.md) · [中文](../zh/WEBSITE.md)
