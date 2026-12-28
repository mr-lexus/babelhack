# Systeemvak

[← Documentatie](README.md)

Als u het venster verbergt, blijven de sessie, ondertitels en niet-opgeslagen instellingen behouden. Klik in Windows met links op het pictogram om het venster te herstellen of met rechts voor het menu. Klik in macOS en Linux op het pictogram en kies **Показать окно** (venster tonen). Het menu beheert vertaling, ondertitels en instellingen. De opname start alleen op verzoek.

`close_to_tray` staat standaard aan in Windows en macOS en uit in Linux. In Linux is soms een AppIndicator-extensie nodig. `minimize_to_tray` werkt onafhankelijk en staat standaard uit. Als het pictogram niet kan worden aangemaakt, werken sluiten en minimaliseren zoals gewoonlijk. In macOS verdwijnt ook het Dock-pictogram.

Kies na de demo **Завершить сессию** (sessie beëindigen). **Выйти из приложения** (app afsluiten) en de systeemopdracht om af te sluiten stoppen de opname, wachten op lopende taken en bewaren de geschiedenis als die optie aanstaat. Ook bij herhaalde verzoeken sluit de app maar één keer af.

## Controle

Test in Windows alleen met een apart demoprofiel. Stel `NATIVE_TEST_PROFILE=1` in en geef `NATIVE_TEST_PID` de ID van het testproces. Gebruik PowerShell 7 (`NATIVE_PWSH`) en WebView2 CDP op poort `9224`. Voer `node scripts/smoke-tray.mjs` uit om verbergen, herstellen, pauzeren, instellingen en afsluiten te controleren. Test macOS en Linux op de bijbehorende systemen.

[smoke-tray.mjs](../../scripts/smoke-tray.mjs) · [native-tray-menu.ps1](../../scripts/native-tray-menu.ps1)

[tray.rs](../../src-tauri/src/tray.rs) · [lib.rs](../../src-tauri/src/lib.rs) · [Tauri](https://v2.tauri.app/learn/system-tray/)

---

[Русский](../ru/TRAY.md) · [English](../en/TRAY.md) · [Українська](../uk/TRAY.md) · [Deutsch](../de/TRAY.md) · [Français](../fr/TRAY.md) · [Español](../es/TRAY.md) · [Português](../pt/TRAY.md) · [Italiano](../it/TRAY.md) · **Nederlands** · [Polski](../pl/TRAY.md) · [Română](../ro/TRAY.md) · [日本語](../ja/TRAY.md) · [한국어](../ko/TRAY.md) · [中文](../zh/TRAY.md)
