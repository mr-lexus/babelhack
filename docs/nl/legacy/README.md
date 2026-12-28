# Archief van Interview Translator

[← Documentatie](../README.md)

Deze notities gaan over het oude Windows-prototype. De [architectuur van Babel Hack](../ARCHITECTURE.md) beschrijft de huidige code.

## Hoe ondertitels konden verdwijnen

WASAPI leverde mono-audio van 16 kHz aan Deepgram. De planner gaf voorrang aan de laatste tekstversie. OpenAI stuurde vertaalfragmenten via Rust en Tauri naar het zwevende React-venster.

Een nieuwe versie kon het concept al vóór `Done` wissen. Door verloren gebeurtenissen bleef oude tekst staan. Bij het herstellen van de verbinding werd de audiobuffer geleegd. Regels werden afgekapt op 300 tekens.

## Zeven geplande wijzigingen en gerapporteerde resultaten

1. Groepen `Delta` nummeren met `seq` en bij `Done` het aantal controleren. Waarschuwingen wezen op ontbrekende groepen.
2. 30 seconden toestaan voor het openen van de OpenAI-stream en 10 seconden tussen fragmenten.
3. Identieke concepten in `current` overslaan en definitieve correcties behouden.
4. De vorige versie in 200 ms laten vervagen.
5. Tokens bundelen tot 50 tekens of een regeleinde. De rest bij afronding of tijdsoverschrijding verzenden.
6. De stop aankondigen. Het plan voorzag in vijf seconden wachttijd. Het prototype annuleerde taken al na 100 ms.
7. Elke vijf seconden `get_overlay_state` aanroepen. De voorlopige functie gaf `None` terug en kon geen tekst herstellen.

Gecoördineerd afsluiten, statusherstel en belastingtests stonden volgens het verslag nog open. Babel Hack leest nu toestandsopnamen met een versienummer via [`get_session_state`](../../../src/session-store.ts).

## Russische originelen met code

[Analyse](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/ANALYSIS.md) · [Implementatieplan](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_PLAN.md) · [Voortgangsverslag](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_COMPLETED.md)

---

[Русский](../../ru/legacy/README.md) · [English](../../en/legacy/README.md) · [Українська](../../uk/legacy/README.md) · [Deutsch](../../de/legacy/README.md) · [Français](../../fr/legacy/README.md) · [Español](../../es/legacy/README.md) · [Português](../../pt/legacy/README.md) · [Italiano](../../it/legacy/README.md) · **Nederlands** · [Polski](../../pl/legacy/README.md) · [Română](../../ro/legacy/README.md) · [日本語](../../ja/legacy/README.md) · [한국어](../../ko/legacy/README.md) · [中文](../../zh/legacy/README.md)
