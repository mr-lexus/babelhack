# Witryna Babel Hack

[← Dokumentacja](README.md)

## Podgląd lokalny

Wykonaj polecenia w katalogu głównym repozytorium, używając Node.js 22 lub nowszego. Przy uruchomieniu serwer generuje pliki statyczne w `artifacts/pages/`.

```sh
npm ci
node scripts/serve-website.mjs
```

[Podgląd](http://127.0.0.1:1431/babelhack/) · [Opublikowana witryna](https://mr-lexus.github.io/babelhack/pl.html)

Edytuj `website/index.html` i `website/locales/*.json`. Każdy język wymaga metadanych, etykiet elementów sterujących i czterech wypowiedzi w demie. Skrypt kompilacji koduje znaki specjalne i sprawdza wymagane pola. Odśwież działający podgląd poleceniem `node website/build.mjs`.

Pod głównym adresem witryny zapisany język ma pierwszeństwo przed językami przeglądarki. Bez JavaScript strona otwiera się po rosyjsku. Bezpośrednie odnośniki `en.html` i `index.html` zawsze otwierają odpowiednio angielską i rosyjską wersję.

Demo odtwarza lokalne nagranie po angielsku bez przechwytywania dźwięku i korzystania z API tłumaczeń. Napisy domyślnie odpowiadają językowi strony, z wyjątkiem strony angielskiej, na której są po rosyjsku. Lista wyboru zmienia tylko napisy w demie.

## Testy i publikacja

Lokalne testy używają zainstalowanej przeglądarki Chrome i WebKit z Playwright. Porównują języki z `LANGUAGES` w `src/types.ts` i sprawdzają odtwarzanie, 17 plików do pobrania, fokus klawiatury, metadane oraz strony bez JavaScript. Zakres szerokości wynosi 320–1440 px. Axe działa przy 390 i 1440 px.

```sh
npx playwright install chromium webkit
npx playwright test --config=playwright.website.config.ts
npx prettier --check website/index.html website/styles.css website/site.js website/build.mjs website/locales website-tests scripts/serve-website.mjs playwright.website.config.ts
```

Po [wydaniu aplikacji](RELEASING.md) sprawdź pakiety, `SHA256SUMS.txt`, wymagania i podpisy. Zaktualizuj wersję w `website/build.mjs` i adresy URL w `website-tests/landing.spec.ts`. Po zmianie CSS lub JavaScript zaktualizuj `?v=`.

[Product website](../../.github/workflows/website.yml) · Żądania scalenia uruchamiają jedynie kontrole. GitHub Pages publikuje sprawdzoną wersję z `main`. Przetestuj bezpośrednie odnośniki, wybór języka, odtwarzanie i pobieranie plików w opublikowanej witrynie.

## Zasoby witryny

Aby utworzyć podgląd 1200 × 630 pikseli, edytuj `website-tests/social-card.html` i uruchom `node website-tests/render-social-card.mjs`. Po zmianie nazwy `social-card-v3.png` zaktualizuj szablon i testy.

Nagrywaj tylko okno aplikacji z profilem demonstracyjnym. Wyświetlaj napisy na neutralnym tle. Upewnij się, że na zrzutach ekranu i filmach nie widać pulpitu, innych programów ani danych osobowych.

- [ocean.mp3](../../website/assets/ocean.mp3) — 14-sekundowe nagranie utworzone w Sound. Czasy rozpoczęcia wypowiedzi znajdują się w `site.js`.
- [app-overlay.png](../../website/assets/app-overlay.png), [app-session.png](../../website/assets/app-session.png), [app-settings.png](../../website/assets/app-settings.png) — Zrzuty ekranu z dema w Windows. Do okna napisów użyj `?overlay=1`.
- [app-icon.svg](../../public/brand/app-icon.svg) → [website/assets/app-icon.svg](../../website/assets/app-icon.svg)
- [Onest](https://github.com/google/fonts/tree/main/ofl/onest) · [SIL Open Font License 1.1](../../website/assets/Onest-OFL.txt)

---

[Русский](../ru/WEBSITE.md) · [English](../en/WEBSITE.md) · [Українська](../uk/WEBSITE.md) · [Deutsch](../de/WEBSITE.md) · [Français](../fr/WEBSITE.md) · [Español](../es/WEBSITE.md) · [Português](../pt/WEBSITE.md) · [Italiano](../it/WEBSITE.md) · [Nederlands](../nl/WEBSITE.md) · **Polski** · [Română](../ro/WEBSITE.md) · [日本語](../ja/WEBSITE.md) · [한국어](../ko/WEBSITE.md) · [中文](../zh/WEBSITE.md)
