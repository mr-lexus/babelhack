# Babel Hack · Untertitel für Videos und Anrufe

[Русский](../ru/README.md) · [English](../en/README.md) · [Українська](../uk/README.md) · **Deutsch** · [Français](../fr/README.md) · [Español](../es/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [Nederlands](../nl/README.md) · [Polski](../pl/README.md) · [Română](../ro/README.md) · [日本語](../ja/README.md) · [한국어](../ko/README.md) · [中文](../zh/README.md)

Babel Hack erkennt Sprache in der Audioausgabe des Computers und zeigt die Übersetzung in einem eigenen Fenster über anderen Apps an.

**[Download](https://github.com/mr-lexus/babelhack/releases/latest)** · [Hörbeispiel](https://mr-lexus.github.io/babelhack/de.html) · [Installation · Windows, macOS, Linux](PLATFORMS.md) · [Sicherheit](SECURITY.md)

Für Spracherkennung und Übersetzung stehen 14 Sprachen zur Auswahl. Welche Sprachpaare unterstützt werden, hängt von den gewählten Modellen ab.

Unter **Einstellungen → Sprache der Benutzeroberfläche** lassen sich 14 Sprachen auswählen. Die Auswahl bleibt nach dem Neustart erhalten und hat keinen Einfluss auf die Sprachen für Erkennung und Übersetzung.

> Bei russischer Oberfläche · **Настройки → Язык интерфейса → Deutsch → Сохранить настройки**

## Erste Schritte

1. Die passende Version installieren. „Demo“ startet ein Beispiel ohne API-Schlüssel. Die Demo auch nach dem letzten Satz mit **Beenden** beenden.
2. Unter **Einstellungen** Sprachen und Ausgabegerät auswählen. Je ein Profil für **Spracherkennung** und **Textübersetzung** wählen.
3. Mit **Einstellungen speichern** speichern. Änderungen an den Sprachen für Erkennung und Übersetzung sowie an Modell, Gerät und Verlauf gelten ab der nächsten Sitzung.
4. Zu **Live-Übersetzung** zurückkehren, ein Video abspielen und auf **Übersetzung starten** klicken.
5. **Pause** unterbricht die Aufnahme. Bereits empfangene Sätze können noch erscheinen. **Beenden** beendet die Sitzung.

![Untertitel für Videos und Anrufe](../images/babelhack-demo.png)

## Verbindungen

Über **+ Hinzufügen** eine Vorlage wählen. Für einen Cloud-Dienst unter **Optionen** die vollständige Endpunkt-URL, das Modell und den eigenen API-Schlüssel (BYOK) eintragen. Für Server ohne Authentifizierung **Ohne Schlüssel** wählen. Jedes Profil mit **Prüfen** testen. Dabei können Kosten entstehen.

Für die lokale Ausführung über die App [Babel Hack Engines](PLATFORMS.md#babel-hack-engines) installieren. **Whisper auf diesem Computer** und **Übersetzung auf diesem Computer** hinzufügen. Modelle herunterladen oder über **Eigene Datei** auswählen (Whisper GGML für Sprache, GGUF für Text). Auf der CPU können Untertitel verzögert erscheinen. Für die GPU ist ein passender Build erforderlich.

Die Spracherkennung erhält den Ton. Bei lokaler Erkennung und Übersetzung in der Cloud erhält der Übersetzungsdienst Text, Kontext und Glossar. Prüfen Sie beide Ziele. Der Schlüssel ist an Profil, Adresse, Protokoll und Anmeldeverfahren gebunden. Auch ein lokaler Server kann Daten weiterleiten.

## Untertitel verwenden

- Mit **Untertitelfenster** die Untertitel ein- oder ausblenden. Unter Windows und X11 geht das auch mit Ctrl+Alt+T, unter macOS mit ⌘⌥T. Unter Wayland die Schaltfläche verwenden.
- Das Fenster an der oberen Leiste verschieben und unten rechts die Größe ändern. In den Einstellungen setzt **Fenster wieder zentrieren** die Größe zurück und zentriert das Fenster. Unter Wayland bestimmt der Compositor die Position.
- Unter **Einstellungen** lassen sich die Schrift der Untertitel anpassen, Begriffe ins Glossar eintragen und Modelle auswählen. Voreingestellt sind Deepgram `nova-3` und OpenAI `gpt-4.1-mini`.
- Original und Übersetzung lassen sich durchsuchen und als TXT, Markdown oder JSON exportieren.
- Kein Text? Pegelanzeige und Lautstärke der Wiedergabe prüfen. In den Einstellungen die gesprochene Sprache und beide Profile kontrollieren. **Verbindungsdiagnose** zeigt Latenz, Warteschlange und verlorene Audiopakete.

**Was hört Babel Hack?** Den gesamten Ton der gewählten Ausgabe einschließlich Benachrichtigungen. Einzelne Apps lassen sich nicht isolieren. Das Mikrofon bleibt ungenutzt.

**Warum ändert sich der Text?** Die Erkennung wird während des Sprechens präzisiert. Die Verzögerung hängt von Satzlänge und Verbindung ab. Übersetzungsfehler sind möglich.

**Funktioniert die App offline?** Ja, wenn beide Modelle und Laufzeitprogramme lokal installiert sind und die verwendeten Server ohne Cloud arbeiten. Demo und Verlauf sind auch offline verfügbar.

**Wo liegen meine Daten?** Die App speichert keinen Ton. Der Verlauf wird lokal unverschlüsselt gespeichert. Das lässt sich abschalten. Die Schlüssel liegen in Credential Manager, Keychain oder Secret Service.

[Infobereich](TRAY.md) · [Forum · Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Fehler melden](CONTRIBUTING.md)

## Entwicklung

- [Mitwirken](CONTRIBUTING.md) · [Architektur](ARCHITECTURE.md) · [Übersetzung im Livestream](LIVE_TRANSLATION.md)
- [Projektwebsite](WEBSITE.md) · [Version veröffentlichen](RELEASING.md) · [GitHub Actions](https://github.com/mr-lexus/babelhack/actions/workflows/desktop.yml)

## Projektgeschichte

- [Änderungsprotokoll](CHANGELOG.md) · [0.9.0](releases/0.9.0.md) · [0.8.0](releases/0.8.0.md) · [0.7.0](releases/0.7.0.md)
- [Tests und Audits](AUDIT.md) · [Produktvergleich](COMPETITORS.md) · [Archiv zur Synchronisierung](legacy/README.md)

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE) · [Babel Hack](../../README.md)
