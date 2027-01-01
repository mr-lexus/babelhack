# Sicherheit · Babel Hack

[← Dokumentation](README.md)

**[Schwachstelle vertraulich melden](https://github.com/mr-lexus/babelhack/security/advisories/new)**

Version, Schritte zur Reproduktion und mögliche Folgen angeben. Falls das Formular fehlt, in [Issues](https://github.com/mr-lexus/babelhack/issues/new/choose) ohne Details um einen privaten Kanal bitten. Schlüssel, Profile und Gespräche vertraulich behandeln. Korrekturen erscheinen in neuen Versionen der aktuellen Reihe 0.x.

## Was hört Babel Hack?

Den gesamten Ton der gewählten Ausgabe einschließlich Benachrichtigungen. Einzelne Apps lassen sich nicht isolieren. Das Mikrofon bleibt ungenutzt.

Die Spracherkennung erhält den Ton. Bei lokaler Erkennung und Übersetzung in der Cloud erhält der Übersetzungsdienst Text, Kontext und Glossar. Prüfen Sie beide Ziele. Der Schlüssel ist an Profil, Adresse, Protokoll und Anmeldeverfahren gebunden. Auch ein lokaler Server kann Daten weiterleiten.

## Wo liegen meine Daten?

Die App speichert keinen Ton. Der Verlauf wird lokal unverschlüsselt gespeichert. Das lässt sich abschalten. Die Schlüssel liegen in Credential Manager, Keychain oder Secret Service. Der Verlauf ist standardmäßig aktiviert.

Die Demo EN → RU sendet keine API-Anfragen und speichert keinen Verlauf. Im Livebetrieb hängt die Verarbeitung von den Kontoeinstellungen bei den Anbietern ab. Vor dem Start **Verlauf auf diesem Computer speichern** deaktivieren, um den Verlauf auszuschalten. Mit **Einstellungen speichern** speichern. Exportierte Dateien bleiben beim Löschen einer Sitzung erhalten.

## Profil und Updates

Vor dem Update die App über den Infobereich beenden. Keine zwei Versionen mit demselben Profil starten. Pfade und Schlüsselnamensraum von Interview Translator bleiben gültig. Ein absoluter Pfad in `BABELHACK_DATA_DIR` oder dem älteren `INTERVIEW_TRANSLATOR_DATA_DIR` ändert den Profilordner. Der Schlüsselspeicher bleibt gleich.

| Betriebssystem | `config.json` · `sessions/` · `app.log` · `models/` |
| --- | --- |
| Windows | `%APPDATA%\interview-translator` |
| macOS | `~/Library/Application Support/interview-translator` |
| Linux | `$XDG_CONFIG_HOME/interview-translator` / `~/.config/interview-translator` |

[Installation · SHA256SUMS.txt](PLATFORMS.md) · [Infobereich](TRAY.md)

## Abhängigkeiten prüfen

`npm audit` · [audit-rust-dependencies.py](../../scripts/audit-rust-dependencies.py) · [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md) · [Tests und Audits](AUDIT.md)

---

[Русский](../ru/SECURITY.md) · [English](../en/SECURITY.md) · [Українська](../uk/SECURITY.md) · **Deutsch** · [Français](../fr/SECURITY.md) · [Español](../es/SECURITY.md) · [Português](../pt/SECURITY.md) · [Italiano](../it/SECURITY.md) · [Nederlands](../nl/SECURITY.md) · [Polski](../pl/SECURITY.md) · [Română](../ro/SECURITY.md) · [日本語](../ja/SECURITY.md) · [한국어](../ko/SECURITY.md) · [中文](../zh/SECURITY.md)
