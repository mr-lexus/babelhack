# Site do Babel Hack

[← Documentação](README.md)

## Prévia local

Execute estes comandos na raiz do repositório com Node.js 22 ou superior. Ao iniciar, o servidor gera os arquivos estáticos em `artifacts/pages/`.

```sh
npm ci
node scripts/serve-website.mjs
```

[Prévia](http://127.0.0.1:1431/babelhack/) · [Site publicado](https://mr-lexus.github.io/babelhack/pt.html)

Edite `website/index.html` e `website/locales/*.json`. Cada idioma precisa de metadados, rótulos dos controles e quatro falas da demonstração. A compilação escapa caracteres especiais e verifica os campos obrigatórios. Atualize a prévia em execução com `node website/build.mjs`.

Na raiz do site, o idioma salvo tem prioridade sobre os idiomas do navegador. Sem JavaScript, a página abre em russo. Os links diretos `en.html` e `index.html` sempre abrem as versões em inglês e russo, respectivamente.

A demonstração reproduz uma gravação local em inglês sem capturar áudio nem chamar APIs de tradução. As legendas seguem o idioma da página, exceto na página em inglês, que exibe legendas em russo. O seletor altera apenas as legendas da demonstração.

## Testes e publicação

Os testes locais usam o Chrome instalado e o WebKit do Playwright. Comparam os idiomas com `LANGUAGES` em `src/types.ts` e verificam a reprodução, os 17 downloads, o foco do teclado, os metadados e as páginas sem JavaScript. As larguras vão de 320 a 1440 px. O Axe é executado em 390 e 1440 px.

```sh
npx playwright install chromium webkit
npx playwright test --config=playwright.website.config.ts
npx prettier --check website/index.html website/styles.css website/site.js website/build.mjs website/locales website-tests scripts/serve-website.mjs playwright.website.config.ts
```

Após [publicar o aplicativo](RELEASING.md), verifique os pacotes, `SHA256SUMS.txt`, os requisitos e as assinaturas. Atualize a versão em `website/build.mjs` e as URLs em `website-tests/landing.spec.ts`. Altere `?v=` quando modificar o CSS ou o JavaScript.

[Product website](../../.github/workflows/website.yml) · Pull requests executam apenas verificações. O GitHub Pages publica a versão verificada da `main`. Teste os links diretos, a seleção de idioma, a reprodução e os downloads no site publicado.

## Recursos do site

Para a prévia de 1200 × 630 pixels, edite `website-tests/social-card.html` e execute `node website-tests/render-social-card.mjs`. Se renomear `social-card-v3.png`, atualize o modelo e os testes.

Capture apenas a janela do aplicativo com um perfil de demonstração. Use uma imagem neutra como fundo das legendas. Verifique se as capturas e os vídeos não mostram a área de trabalho, outros programas ou dados pessoais.

- [ocean.mp3](../../website/assets/ocean.mp3) — Gravação de 14 segundos criada com o Sound. Os tempos de início das falas ficam em `site.js`.
- [app-overlay.png](../../website/assets/app-overlay.png), [app-session.png](../../website/assets/app-session.png), [app-settings.png](../../website/assets/app-settings.png) — Capturas da demonstração no Windows. Use `?overlay=1` para a janela de legendas.
- [app-icon.svg](../../public/brand/app-icon.svg) → [website/assets/app-icon.svg](../../website/assets/app-icon.svg)
- [Onest](https://github.com/google/fonts/tree/main/ofl/onest) · [SIL Open Font License 1.1](../../website/assets/Onest-OFL.txt)

---

[Русский](../ru/WEBSITE.md) · [English](../en/WEBSITE.md) · [Українська](../uk/WEBSITE.md) · [Deutsch](../de/WEBSITE.md) · [Français](../fr/WEBSITE.md) · [Español](../es/WEBSITE.md) · **Português** · [Italiano](../it/WEBSITE.md) · [Nederlands](../nl/WEBSITE.md) · [Polski](../pl/WEBSITE.md) · [Română](../ro/WEBSITE.md) · [日本語](../ja/WEBSITE.md) · [한국어](../ko/WEBSITE.md) · [中文](../zh/WEBSITE.md)
