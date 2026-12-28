# Eerdere controles van Babel Hack

[← Documentatie](README.md)

De resultaten gelden voor de onderzochte builds. Zie [GitHub Actions](https://github.com/mr-lexus/babelhack/actions) voor recente controles en de [architectuur](ARCHITECTURE.md) voor de huidige werking.

## Oplossingen voor 0.8.0

- Een leesfout in het profiel blokkeert schrijfbewerkingen, ook bij het verplaatsen van een venster. Alleen als het bestand ontbreekt, maakt de app een profiel aan.
- Bij een definitieve herkenningsfout geeft de app het audioapparaat vrij. Na een verbroken verbinding blijft onvertaalde tekst achter de eerdere zinnen staan. De waarschuwing blijft zichtbaar.
- Als je de laatste sessie verwijdert, worden beide vensters leeggemaakt. Zoeken werkt ook in het archief. Een nieuwe zin werkt één samenvatting bij zonder de map opnieuw te lezen.
- Het systeemvak en beide vensters tonen wanneer de demo klaar is. Playwright gebruikt poort 1422, Vite en Tauri gebruiken 1430.

### Windows x64 · 20 december 2026

De webbuild en de debugbuild voor desktop slaagden, evenals 41 Rust-tests, 32 Playwright-tests (Chromium, WebKit, axe), Clippy, rustfmt en Prettier. De handmatige controle in een apart profiel omvatte beide vensters, de bediening van de demo, zoeken, het annuleren van een verwijdering en afsluiten.

Zeven integratietests werden overgeslagen. De volledige scenario’s voor WebView2 CDP en het systeemvak, het daadwerkelijk verwijderen van de laatste vermelding in de app, de installatieprogramma’s, macOS en Linux bleven buiten de controle.

## Afhankelijkheden

Bij 0.7.0 en de volgende controle meldde `npm audit` geen problemen. OSV controleerde beide keren 609 pakketten uit het register. Het aantal meldingen over beëindigd onderhoud steeg van zes (`proc-macro-error`, `unic-*` (5)) naar tien (ook `chrono`, `zbus_names`, `zvariant`, `zvariant_derive`). De [scanner](../../scripts/audit-rust-dependencies.py) slaat de lokale versie van [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md) met de oplossing voor [RUSTSEC-2024-0429](https://rustsec.org/advisories/RUSTSEC-2024-0429.html) over.

Voer na wijzigingen aan Cargo.lock onder Windows `cargo tree --locked --manifest-path src-tauri/Cargo.toml -p cpal --depth 1` uit. Bij `cpal 0.18.1` werkten `windows` en `windows-core` samen op versie 0.62.2. De combinatie met `windows-core` 0.61.2 veroorzaakte E0277 en E0599.

## Versie 0.2 · 3 oktober 2026

Een begrensde FIFO-wachtrij behield definitieve zinnen, inclusief herhalingen. De sessie kreeg acht seconden om af te sluiten. Bij vertaalfouten bleef de brontekst beschikbaar. Sleutels werden afzonderlijk overgezet. De update van rustls 0.23.43 naar 0.23.45 verhielp [RUSTSEC-2026-0285](https://rustsec.org/advisories/RUSTSEC-2026-0285.html).

29 Rust-tests, drie afzonderlijke integratietests en zeven Playwright-tests slaagden. EXE en NSIS voor Windows x64 werden gebouwd. Een kort synthetisch fragment bevestigde alleen de API-verbinding. Het verslag vermeldde ook [RUSTSEC-2024-0370](https://rustsec.org/advisories/RUSTSEC-2024-0370.html) en [RUSTSEC-2025-0100](https://rustsec.org/advisories/RUSTSEC-2025-0100.html).

[OpenAI](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-5.2) · [Deepgram](https://developers.deepgram.com/reference/speech-to-text/listen-streaming) · [CloseStream](https://developers.deepgram.com/docs/close-stream) · [KeepAlive](https://developers.deepgram.com/docs/audio-keep-alive)

[Volledig verslag in het Russisch](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/AUDIT.md)

---

[Русский](../ru/AUDIT.md) · [English](../en/AUDIT.md) · [Українська](../uk/AUDIT.md) · [Deutsch](../de/AUDIT.md) · [Français](../fr/AUDIT.md) · [Español](../es/AUDIT.md) · [Português](../pt/AUDIT.md) · [Italiano](../it/AUDIT.md) · **Nederlands** · [Polski](../pl/AUDIT.md) · [Română](../ro/AUDIT.md) · [日本語](../ja/AUDIT.md) · [한국어](../ko/AUDIT.md) · [中文](../zh/AUDIT.md)
