# Symbol im Infobereich

[← Dokumentation](README.md)

Beim Ausblenden bleiben Sitzung, Untertitel und ungespeicherte Einstellungen erhalten. Unter Windows stellt ein Linksklick auf das Symbol das Fenster wieder her, ein Rechtsklick öffnet das Menü. Unter macOS und Linux klicken Sie auf das Symbol und wählen **Показать окно** (Fenster anzeigen). Das Menü steuert Übersetzung, Untertitel und Einstellungen. Die Aufnahme beginnt nur auf Anforderung.

`close_to_tray` ist unter Windows und macOS standardmäßig aktiv, unter Linux inaktiv. Linux benötigt eventuell eine AppIndicator-Erweiterung. `minimize_to_tray` ist unabhängig und standardmäßig aus. Falls das Symbol nicht erstellt werden kann, funktionieren Schließen und Minimieren wie gewohnt. Unter macOS verschwindet auch das Dock-Symbol.

Wählen Sie nach der Demo **Завершить сессию** (Sitzung beenden). **Выйти из приложения** (Programm beenden) und der Systembefehl zum Beenden stoppen die Aufnahme, warten auf offene Aufgaben und speichern bei aktivierter Option den Verlauf. Auch bei mehreren Anfragen läuft dieser Vorgang nur einmal.

## Prüfung

Unter Windows nur mit separatem Demoprofil testen. Setzen Sie `NATIVE_TEST_PROFILE=1` und `NATIVE_TEST_PID` auf die ID des Testprozesses. Verwenden Sie PowerShell 7 (`NATIVE_PWSH`) und WebView2 CDP auf Port `9224`. `node scripts/smoke-tray.mjs` prüft Ausblenden, Wiederherstellen, Pause, Einstellungen und Beenden. Testen Sie macOS und Linux auf den jeweiligen Systemen.

[smoke-tray.mjs](../../scripts/smoke-tray.mjs) · [native-tray-menu.ps1](../../scripts/native-tray-menu.ps1)

[tray.rs](../../src-tauri/src/tray.rs) · [lib.rs](../../src-tauri/src/lib.rs) · [Tauri](https://v2.tauri.app/learn/system-tray/)

---

[Русский](../ru/TRAY.md) · [English](../en/TRAY.md) · [Українська](../uk/TRAY.md) · **Deutsch** · [Français](../fr/TRAY.md) · [Español](../es/TRAY.md) · [Português](../pt/TRAY.md) · [Italiano](../it/TRAY.md) · [Nederlands](../nl/TRAY.md) · [Polski](../pl/TRAY.md) · [Română](../ro/TRAY.md) · [日本語](../ja/TRAY.md) · [한국어](../ko/TRAY.md) · [中文](../zh/TRAY.md)
