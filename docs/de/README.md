# Babel Hack · Untertitel für Videos und Anrufe

[Русский](../ru/README.md) · [English](../en/README.md) · [Українська](../uk/README.md) · **Deutsch** · [Français](../fr/README.md) · [Español](../es/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [Nederlands](../nl/README.md) · [Polski](../pl/README.md) · [Română](../ro/README.md) · [日本語](../ja/README.md) · [한국어](../ko/README.md) · [中文](../zh/README.md)

Babel Hack erkennt Sprache in der Audioausgabe des Computers und zeigt die Übersetzung in einem eigenen Fenster über anderen Apps an.

**[Download](https://github.com/mr-lexus/babelhack/releases/latest)** · [Hörbeispiel](https://mr-lexus.github.io/babelhack/de.html) · [Installation · Windows, macOS, Linux](PLATFORMS.md) · [Sicherheit](SECURITY.md)

Es gibt 14 Sprachen. Die Erkennung hängt vom Deepgram-Modell ab. Die Desktop-Oberfläche ist derzeit auf Russisch. Für Live-Übersetzungen sind eigene API-Schlüssel für Deepgram und OpenAI nötig. Beide Dienste rechnen einzeln ab. Ein ChatGPT-Abo deckt die API-Kosten nicht ab.

## Erste Schritte

1. Die passende Version installieren. „Демо“ startet ein Beispiel ohne API-Schlüssel. Die Demo auch nach dem letzten Satz mit **Завершить** beenden.
2. Unter „Настройки“ die Schlüssel für Deepgram und OpenAI eintragen. Sprachen und Wiedergabegerät auswählen.
3. Mit **Сохранить настройки** speichern. Änderungen an Sprache, Modell, Gerät und Verlauf gelten ab der nächsten Sitzung.
4. Zu **Живой перевод** zurückkehren, ein Video abspielen und auf **Начать перевод** klicken.
5. **Пауза** unterbricht die Aufnahme. Bereits empfangene Sätze können noch erscheinen. **Завершить** beendet die Sitzung.

![Untertitel für Videos und Anrufe](../images/babelhack-demo.png)

## Untertitel verwenden

- Mit **Окно субтитров** die Untertitel ein- oder ausblenden. Unter Windows und X11 geht das auch mit Ctrl+Alt+T, unter macOS mit ⌘⌥T. Unter Wayland die Schaltfläche verwenden.
- Das Fenster an der oberen Leiste verschieben und unten rechts die Größe ändern. In den Einstellungen setzt **Вернуть окно в центр** die Größe zurück und zentriert das Fenster. Unter Wayland bestimmt der Compositor die Position.
- Unter **Настройки** lassen sich die Schrift der Untertitel anpassen, Begriffe ins Glossar eintragen und Modelle auswählen. Voreingestellt sind Deepgram `nova-3` und OpenAI `gpt-4.1-mini`.
- Original und Übersetzung lassen sich durchsuchen und als TXT, Markdown oder JSON exportieren.
- Kein Text? Pegelanzeige und Lautstärke der Wiedergabe prüfen. In den Einstellungen die gesprochene Sprache und die API-Schlüssel kontrollieren. **Диагностика подключения** zeigt Latenz, Warteschlange und verlorene Audiopakete.

**Was hört Babel Hack?** Den gesamten Ton der gewählten Ausgabe einschließlich Benachrichtigungen. Einzelne Apps lassen sich nicht isolieren. Das Mikrofon bleibt ungenutzt.

**Warum ändert sich der Text?** Die Erkennung wird während des Sprechens präzisiert. Die Verzögerung hängt von Satzlänge und Verbindung ab. Übersetzungsfehler sind möglich.

**Funktioniert die App offline?** Die Live-Übersetzung braucht eine Verbindung zu Deepgram und OpenAI. Demo und gespeicherter Verlauf sind offline verfügbar.

**Wo liegen meine Daten?** Die App speichert keinen Ton. Der Verlauf wird lokal unverschlüsselt gespeichert. Das lässt sich abschalten. Die Schlüssel liegen in Credential Manager, Keychain oder Secret Service.

[Infobereich](TRAY.md) · [Forum · Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Fehler melden](CONTRIBUTING.md)

## Entwicklung

- [Mitwirken](CONTRIBUTING.md) · [Architektur](ARCHITECTURE.md) · [Übersetzung im Livestream](LIVE_TRANSLATION.md)
- [Projektwebsite](WEBSITE.md) · [Version veröffentlichen](RELEASING.md) · [GitHub Actions](https://github.com/mr-lexus/babelhack/actions/workflows/desktop.yml)

## Projektgeschichte

- [Änderungsprotokoll](CHANGELOG.md) · [0.8.0](releases/0.8.0.md) · [0.7.0](releases/0.7.0.md)
- [Tests und Audits](AUDIT.md) · [Produktvergleich](COMPETITORS.md) · [Archiv zur Synchronisierung](legacy/README.md)

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE) · [Babel Hack](../../README.md)
