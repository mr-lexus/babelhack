# Zona de notificare

[← Documentație](README.md)

Ascunderea ferestrei păstrează sesiunea, subtitrările și setările nesalvate. În Windows, un clic stânga pe pictogramă readuce fereastra, iar un clic dreapta deschide meniul. În macOS și Linux, apăsați pictograma și alegeți **Показать окно** (afișați fereastra). Meniul controlează traducerea, subtitrările și setările. Captura începe doar la cerere.

`close_to_tray` este activat implicit în Windows și macOS și dezactivat în Linux. Linux poate necesita o extensie AppIndicator. `minimize_to_tray` este independent și dezactivat implicit. Dacă pictograma nu poate fi creată, închiderea și minimizarea funcționează normal. În macOS dispare și pictograma din Dock.

După demonstrație, alegeți **Завершить сессию** (încheiați sesiunea). **Выйти из приложения** (ieșiți din aplicație) și comanda de ieșire a sistemului opresc captura, așteaptă sarcinile în curs și salvează istoricul dacă opțiunea este activă. Cererile repetate declanșează o singură închidere.

## Verificare

În Windows folosiți numai un profil demonstrativ separat. Setați `NATIVE_TEST_PROFILE=1` și atribuiți variabilei `NATIVE_TEST_PID` ID-ul procesului de testare. Folosiți PowerShell 7 (`NATIVE_PWSH`) și WebView2 CDP pe portul `9224`. Rulați `node scripts/smoke-tray.mjs` pentru a verifica ascunderea, restaurarea, pauza, setările și ieșirea. Verificați macOS și Linux pe sistemele respective.

[smoke-tray.mjs](../../scripts/smoke-tray.mjs) · [native-tray-menu.ps1](../../scripts/native-tray-menu.ps1)

[tray.rs](../../src-tauri/src/tray.rs) · [lib.rs](../../src-tauri/src/lib.rs) · [Tauri](https://v2.tauri.app/learn/system-tray/)

---

[Русский](../ru/TRAY.md) · [English](../en/TRAY.md) · [Українська](../uk/TRAY.md) · [Deutsch](../de/TRAY.md) · [Français](../fr/TRAY.md) · [Español](../es/TRAY.md) · [Português](../pt/TRAY.md) · [Italiano](../it/TRAY.md) · [Nederlands](../nl/TRAY.md) · [Polski](../pl/TRAY.md) · **Română** · [日本語](../ja/TRAY.md) · [한국어](../ko/TRAY.md) · [中文](../zh/TRAY.md)
