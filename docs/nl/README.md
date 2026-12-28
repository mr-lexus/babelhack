# Babel Hack · Ondertitels voor video’s en gesprekken

[Русский](../ru/README.md) · [English](../en/README.md) · [Українська](../uk/README.md) · [Deutsch](../de/README.md) · [Français](../fr/README.md) · [Español](../es/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · **Nederlands** · [Polski](../pl/README.md) · [Română](../ro/README.md) · [日本語](../ja/README.md) · [한국어](../ko/README.md) · [中文](../zh/README.md)

Babel Hack zet spraak uit de audio-uitvoer van je computer om in tekst en toont de vertaling in een apart venster boven je apps.

**[Downloaden](https://github.com/mr-lexus/babelhack/releases/latest)** · [Audiofragment](https://mr-lexus.github.io/babelhack/nl.html) · [Installatie · Windows, macOS, Linux](PLATFORMS.md) · [Beveiliging](SECURITY.md)

Je kunt 14 talen kiezen. De herkenning hangt af van het Deepgram-model. De app heeft momenteel een Russische interface. Voor live vertaling heb je eigen API-sleutels van Deepgram en OpenAI nodig. Beide diensten brengen apart kosten in rekening. Een ChatGPT-abonnement dekt de API-kosten niet.

## Aan de slag

1. Installeer de versie voor je systeem. Klik op ‘Демо’ voor een voorbeeld zonder API-sleutels. Klik ook na de laatste zin op **Завершить** om de demo te sluiten.
2. Voeg onder ‘Настройки’ je sleutels voor Deepgram en OpenAI toe. Kies de talen en het afspeelapparaat.
3. Klik op **Сохранить настройки** om op te slaan. Wijzigingen in taal, model, apparaat en geschiedenis gelden vanaf de volgende sessie.
4. Ga terug naar **Живой перевод**, speel een video af en klik op **Начать перевод**.
5. **Пауза** pauzeert de opname. Eerder ontvangen zinnen kunnen nog verschijnen. Klik op **Завершить** om de sessie te beëindigen.

![Ondertitels voor video’s en gesprekken](../images/babelhack-demo.png)

## Ondertitels gebruiken

- Met de knop **Окно субтитров** toon of verberg je de ondertitels. Je kunt ook Ctrl+Alt+T gebruiken op Windows en X11 of ⌘⌥T op macOS. Gebruik onder Wayland de knop.
- Sleep het venster aan de bovenbalk en pas het formaat aan via de rechteronderhoek. Met **Вернуть окно в центр** in de instellingen herstel je het oorspronkelijke formaat en centreer je het venster. Onder Wayland bepaalt de compositor de positie.
- In **Настройки** kun je het lettertype van de ondertitels aanpassen, termen aan de woordenlijst toevoegen en modellen kiezen. De standaardmodellen zijn Deepgram `nova-3` en OpenAI `gpt-4.1-mini`.
- Zoek in het origineel en de vertaling. Exporteer de sessie als TXT, Markdown of JSON.
- Geen tekst? Controleer de geluidsmeter en het volume van de speler. Kijk in de instellingen of de gesproken taal en de API-sleutels kloppen. Open **Диагностика подключения** voor de vertraging, de zinnen in de wachtrij en het aantal verloren audiopakketten.

**Wat hoort Babel Hack?** Al het geluid van de gekozen uitvoer, inclusief meldingen. Je kunt geen afzonderlijke app isoleren. De microfoon wordt niet gebruikt.

**Waarom verandert de tekst?** De herkenning wordt bijgesteld terwijl iemand spreekt. De vertraging hangt af van de zinslengte en het netwerk. Vertalingen kunnen fouten bevatten.

**Werkt de app offline?** Live vertaling vereist een verbinding met Deepgram en OpenAI. De demo en opgeslagen geschiedenis werken offline.

**Waar staan mijn gegevens?** De app bewaart geen audio. De geschiedenis wordt lokaal en onversleuteld opgeslagen. Je kunt dit uitschakelen. De sleutels staan in Credential Manager, Keychain of Secret Service.

[Systeemvak](TRAY.md) · [Forum · Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Een fout melden](CONTRIBUTING.md)

## Ontwikkeling

- [Bijdragen](CONTRIBUTING.md) · [Architectuur](ARCHITECTURE.md) · [Streamingvertaling](LIVE_TRANSLATION.md)
- [Projectwebsite](WEBSITE.md) · [Een versie uitbrengen](RELEASING.md) · [GitHub Actions](https://github.com/mr-lexus/babelhack/actions/workflows/desktop.yml)

## Projectgeschiedenis

- [Wijzigingslogboek](CHANGELOG.md) · [0.8.0](releases/0.8.0.md) · [0.7.0](releases/0.7.0.md)
- [Tests en audits](AUDIT.md) · [Productvergelijking](COMPETITORS.md) · [Archief over synchronisatie](legacy/README.md)

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE) · [Babel Hack](../../README.md)
