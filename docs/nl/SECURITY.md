# Beveiliging · Babel Hack

[← Documentatie](README.md)

**[Een kwetsbaarheid vertrouwelijk melden](https://github.com/mr-lexus/babelhack/security/advisories/new)**

Vermeld de versie, de stappen om het probleem te reproduceren en de mogelijke gevolgen. Vraag in [Issues](https://github.com/mr-lexus/babelhack/issues/new/choose) zonder verdere details om een privékanaal als het formulier ontbreekt. Houd sleutels, profielen en gesprekken privé. Oplossingen verschijnen in nieuwe versies van de huidige 0.x-reeks.

## Wat hoort Babel Hack?

Al het geluid van de gekozen uitvoer, inclusief meldingen. Je kunt geen afzonderlijke app isoleren. De microfoon wordt niet gebruikt. Deepgram ontvangt audio via WebSocket en stuurt tekst terug terwijl iemand spreekt. OpenAI vertaalt elke zin op basis van het voorafgaande gesprek en je woordenlijst.

## Waar staan mijn gegevens?

De app bewaart geen audio. De geschiedenis wordt lokaal en onversleuteld opgeslagen. Je kunt dit uitschakelen. De sleutels staan in Credential Manager, Keychain of Secret Service. De geschiedenis staat standaard aan.

De demo EN → RU doet geen API-aanroepen en bewaart geen geschiedenis. Bij live vertaling hangt de verwerking af van je accounts bij de aanbieders. Schakel **Сохранять историю на компьютере** voor de start uit om geen geschiedenis te bewaren. Klik op **Сохранить настройки** om op te slaan. Geëxporteerde bestanden blijven staan als je een sessie verwijdert.

## Profiel en updates

Sluit de app via het systeemvak voordat je bijwerkt. Gebruik nooit twee versies tegelijk met hetzelfde profiel. De paden en de naamruimte voor sleutels van Interview Translator blijven geldig. Geef een absoluut pad op in `BABELHACK_DATA_DIR` of de oudere variabele `INTERVIEW_TRANSLATOR_DATA_DIR` om de profielmap te wijzigen. De sleutelopslag blijft gelijk.

| Besturingssysteem | `config.json` · `sessions/` · `app.log` |
| --- | --- |
| Windows | `%APPDATA%\interview-translator` |
| macOS | `~/Library/Application Support/interview-translator` |
| Linux | `$XDG_CONFIG_HOME/interview-translator` / `~/.config/interview-translator` |

[Installatie · SHA256SUMS.txt](PLATFORMS.md) · [Systeemvak](TRAY.md)

## Afhankelijkheden controleren

`npm audit` · [audit-rust-dependencies.py](../../scripts/audit-rust-dependencies.py) · [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md) · [Tests en audits](AUDIT.md)

---

[Русский](../ru/SECURITY.md) · [English](../en/SECURITY.md) · [Українська](../uk/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [Français](../fr/SECURITY.md) · [Español](../es/SECURITY.md) · [Português](../pt/SECURITY.md) · [Italiano](../it/SECURITY.md) · **Nederlands** · [Polski](../pl/SECURITY.md) · [Română](../ro/SECURITY.md) · [日本語](../ja/SECURITY.md) · [한국어](../ko/SECURITY.md) · [中文](../zh/SECURITY.md)
