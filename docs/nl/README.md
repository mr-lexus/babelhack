# Babel Hack · Ondertitels voor video’s en gesprekken

[Русский](../ru/README.md) · [English](../en/README.md) · [Українська](../uk/README.md) · [Deutsch](../de/README.md) · [Français](../fr/README.md) · [Español](../es/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · **Nederlands** · [Polski](../pl/README.md) · [Română](../ro/README.md) · [日本語](../ja/README.md) · [한국어](../ko/README.md) · [中文](../zh/README.md)

Babel Hack zet spraak uit de audio-uitvoer van je computer om in tekst en toont de vertaling in een apart venster boven je apps.

**[Downloaden](https://github.com/mr-lexus/babelhack/releases/latest)** · [Audiofragment](https://mr-lexus.github.io/babelhack/nl.html) · [Installatie · Windows, macOS, Linux](PLATFORMS.md) · [Beveiliging](SECURITY.md)

Voor spraakherkenning en vertaling kun je uit 14 talen kiezen. De gekozen modellen bepalen welke taalcombinaties beschikbaar zijn.

Via **Instellingen → Interfacetaal** kun je uit 14 talen kiezen. De app onthoudt je keuze na het opnieuw starten. De talen voor spraakherkenning en vertaling blijven hetzelfde.

> Als de interface in het Russisch staat · **Настройки → Язык интерфейса → Nederlands → Сохранить настройки**

## Aan de slag

1. Installeer de versie voor je systeem. Klik op ‘Demo’ voor een voorbeeld zonder API-sleutels. Klik ook na de laatste zin op **Beëindigen** om de demo te sluiten.
2. Open **Instellingen** en kies de talen en de audio-uitgang. Kies een profiel voor **Spraakherkenning** en een voor **Tekstvertaling**.
3. Klik op **Instellingen opslaan** om op te slaan. Wijzigingen in de talen voor spraakherkenning en vertaling, het model, het apparaat en de geschiedenis gelden vanaf de volgende sessie.
4. Ga terug naar **Live vertalen**, speel een video af en klik op **Vertaling starten**.
5. **Pauzeren** pauzeert de opname. Eerder ontvangen zinnen kunnen nog verschijnen. Klik op **Beëindigen** om de sessie te beëindigen.

![Ondertitels voor video’s en gesprekken](../images/babelhack-demo.png)

## Verbindingen

Kies een sjabloon via **+ Toevoegen**. Geef voor een clouddienst onder **Opties** de volledige URL van het eindpunt, het model en je eigen API-sleutel (BYOK) op. Kies **Zonder sleutel** voor een server zonder authenticatie. Test elk profiel met **Controleren**. De aanbieder kan hiervoor kosten in rekening brengen.

Installeer [Babel Hack Engines](PLATFORMS.md#babel-hack-engines) om lokale modellen vanuit de app te starten. Voeg **Whisper op deze computer** en **Vertaling op deze computer** toe. Download de modellen of kies **Eigen bestand** (Whisper GGML voor spraak en GGUF voor tekst). Op de CPU kan vertraging ontstaan. Voor de GPU heb je een geschikte build nodig.

De spraakherkenner ontvangt audio. Bij lokale herkenning en vertaling in de cloud ontvangt de vertaaldienst tekst, context en woordenlijst. Controleer beide bestemmingen. De sleutel is gekoppeld aan profiel, adres, protocol en authenticatiemethode. Ook een lokale server kan gegevens doorsturen.

## Ondertitels gebruiken

- Met de knop **Ondertitelvenster** toon of verberg je de ondertitels. Je kunt ook Ctrl+Alt+T gebruiken op Windows en X11 of ⌘⌥T op macOS. Gebruik onder Wayland de knop.
- Sleep het venster aan de bovenbalk en pas het formaat aan via de rechteronderhoek. Met **Venster opnieuw centreren** in de instellingen herstel je het oorspronkelijke formaat en centreer je het venster. Onder Wayland bepaalt de compositor de positie.
- In **Instellingen** kun je het lettertype van de ondertitels aanpassen, termen aan de woordenlijst toevoegen en modellen kiezen. De standaardmodellen zijn Deepgram `nova-3` en OpenAI `gpt-4.1-mini`.
- Zoek in het origineel en de vertaling. Exporteer de sessie als TXT, Markdown of JSON.
- Geen tekst? Controleer de geluidsmeter en het volume van de speler. Kijk in de instellingen of de gesproken taal en beide profielen kloppen. Open **Verbindingsdiagnose** voor de vertraging, de zinnen in de wachtrij en het aantal verloren audiopakketten.

**Wat hoort Babel Hack?** Al het geluid van de gekozen uitvoer, inclusief meldingen. Je kunt geen afzonderlijke app isoleren. De microfoon wordt niet gebruikt.

**Waarom verandert de tekst?** De herkenning wordt bijgesteld terwijl iemand spreekt. De vertraging hangt af van de zinslengte en het netwerk. Vertalingen kunnen fouten bevatten.

**Werkt de app offline?** Ja, als beide modellen en lokale programma’s geïnstalleerd zijn en de gebruikte servers zonder clouddiensten werken. De demo en geschiedenis werken ook offline.

**Waar staan mijn gegevens?** De app bewaart geen audio. De geschiedenis wordt lokaal en onversleuteld opgeslagen. Je kunt dit uitschakelen. De sleutels staan in Credential Manager, Keychain of Secret Service.

[Systeemvak](TRAY.md) · [Forum · Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Een fout melden](CONTRIBUTING.md)

## Ontwikkeling

- [Bijdragen](CONTRIBUTING.md) · [Architectuur](ARCHITECTURE.md) · [Streamingvertaling](LIVE_TRANSLATION.md)
- [Projectwebsite](WEBSITE.md) · [Een versie uitbrengen](RELEASING.md) · [GitHub Actions](https://github.com/mr-lexus/babelhack/actions/workflows/desktop.yml)

## Projectgeschiedenis

- [Wijzigingslogboek](CHANGELOG.md) · [0.9.0](releases/0.9.0.md) · [0.8.0](releases/0.8.0.md) · [0.7.0](releases/0.7.0.md)
- [Tests en audits](AUDIT.md) · [Productvergelijking](COMPETITORS.md) · [Archief over synchronisatie](legacy/README.md)

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE) · [Babel Hack](../../README.md)
