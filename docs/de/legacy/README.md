# Archiv zu Interview Translator

[← Dokumentation](../README.md)

Hier geht es um den früheren Windows-Prototyp. Die [Architektur von Babel Hack](../ARCHITECTURE.md) beschreibt die aktuelle Implementierung.

## Warum Untertitel verschwinden konnten

WASAPI lieferte Deepgram Mono-Audio mit 16 kHz. Die Ablaufsteuerung bevorzugte die neueste Textfassung. OpenAI schickte Übersetzungsfragmente über Rust und Tauri an das React-Overlay.

Eine neue Fassung konnte den Entwurf vor `Done` löschen. Bei verlorenen Ereignissen blieb alter Text stehen. Beim Wiederverbinden wurde der Audiopuffer geleert. Zeilen wurden auf 300 Zeichen gekürzt.

## Sieben geplante Änderungen und dokumentierte Ergebnisse

1. `Delta`-Pakete mit `seq` nummerieren und ihre Anzahl mit `Done` abgleichen. Warnungen zeigten mögliche Lücken.
2. 30 Sekunden für den Aufbau des OpenAI-Streams und 10 Sekunden zwischen Datenblöcken erlauben.
3. Gleiche Entwürfe in `current` überspringen, endgültige Korrekturen beibehalten.
4. Die vorherige Fassung über 200 ms ausblenden.
5. Tokens bis zu 50 Zeichen oder einem Zeilenumbruch bündeln. Reste bei Abschluss oder Zeitüberschreitung senden.
6. Das Beenden ankündigen. Geplant waren fünf Sekunden Wartezeit. Der Prototyp brach Aufgaben bereits nach 100 ms ab.
7. `get_overlay_state` alle fünf Sekunden abfragen. Die Platzhalterfunktion lieferte `None` und konnte keinen Text wiederherstellen.

Koordiniertes Beenden, Zustandswiederherstellung und Lasttests blieben laut Bericht offen. Heute liest Babel Hack versionierte Zustandsdaten über [`get_session_state`](../../../src/session-store.ts).

## Russische Originale mit Code

[Analyse](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/ANALYSIS.md) · [Umsetzungsplan](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_PLAN.md) · [Ergebnisbericht](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_COMPLETED.md)

---

[Русский](../../ru/legacy/README.md) · [English](../../en/legacy/README.md) · [Українська](../../uk/legacy/README.md) · **Deutsch** · [Français](../../fr/legacy/README.md) · [Español](../../es/legacy/README.md) · [Português](../../pt/legacy/README.md) · [Italiano](../../it/legacy/README.md) · [Nederlands](../../nl/legacy/README.md) · [Polski](../../pl/legacy/README.md) · [Română](../../ro/legacy/README.md) · [日本語](../../ja/legacy/README.md) · [한국어](../../ko/legacy/README.md) · [中文](../../zh/legacy/README.md)
