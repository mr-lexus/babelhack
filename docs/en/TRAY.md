# System tray

[← Documentation](README.md)

Hiding the window keeps the session, captions and unsaved settings active. On Windows, left-click the icon to restore the window or right-click for the menu. On macOS and Linux, click the icon and select **Показать окно** (show window). The menu controls translation, captions and settings. Capture starts only on request.

`close_to_tray` defaults to on for Windows and macOS, off for Linux. Linux may need an AppIndicator extension. `minimize_to_tray` is independent and off by default. If tray creation fails, closing and minimizing work normally. Hiding on macOS hides the Dock icon too.

Choose **Завершить сессию** (end session) after the demo. **Выйти из приложения** (quit) and system Quit both stop capture, wait for pending work and save history if enabled. Repeated exit requests run shutdown only once.

## Verification

Test on Windows with a separate demo profile only. Set `NATIVE_TEST_PROFILE=1` and `NATIVE_TEST_PID` to the test process ID. Use PowerShell 7 (`NATIVE_PWSH`) and WebView2 CDP on port `9224`. Run `node scripts/smoke-tray.mjs` to check hiding, restoring, pausing, settings and exit. Check macOS and Linux on their own hosts.

[smoke-tray.mjs](../../scripts/smoke-tray.mjs) · [native-tray-menu.ps1](../../scripts/native-tray-menu.ps1)

[tray.rs](../../src-tauri/src/tray.rs) · [lib.rs](../../src-tauri/src/lib.rs) · [Tauri](https://v2.tauri.app/learn/system-tray/)

---

[Русский](../ru/TRAY.md) · **English** · [Українська](../uk/TRAY.md) · [Deutsch](../de/TRAY.md) · [Français](../fr/TRAY.md) · [Español](../es/TRAY.md) · [Português](../pt/TRAY.md) · [Italiano](../it/TRAY.md) · [Nederlands](../nl/TRAY.md) · [Polski](../pl/TRAY.md) · [Română](../ro/TRAY.md) · [日本語](../ja/TRAY.md) · [한국어](../ko/TRAY.md) · [中文](../zh/TRAY.md)
