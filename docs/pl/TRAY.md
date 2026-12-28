# Obszar powiadomień

[← Dokumentacja](README.md)

Ukrycie okna zachowuje sesję, napisy i niezapisane ustawienia. W Windows kliknięcie ikony lewym przyciskiem przywraca okno, a prawym otwiera menu. W macOS i Linuksie kliknij ikonę i wybierz **Показать окно** (pokaż okno). Menu steruje tłumaczeniem, napisami i ustawieniami. Przechwytywanie rozpoczyna się tylko na żądanie.

`close_to_tray` jest domyślnie włączone w Windows i macOS, a wyłączone w Linuksie. Linux może wymagać rozszerzenia AppIndicator. Opcja `minimize_to_tray` jest niezależna i domyślnie wyłączona. Jeśli nie uda się utworzyć ikony, zamykanie i minimalizacja działają standardowo. W macOS znika też ikona w Docku.

Po demonstracji wybierz **Завершить сессию** (zakończ sesję). **Выйти из приложения** (zamknij aplikację) i systemowe polecenie wyjścia zatrzymują przechwytywanie, czekają na zadania i zapisują historię, jeśli ta opcja jest aktywna. Powtarzanie polecenia uruchamia tylko jedną procedurę zamykania.

## Weryfikacja

W Windows używaj tylko oddzielnego profilu demonstracyjnego. Ustaw `NATIVE_TEST_PROFILE=1` i przypisz do `NATIVE_TEST_PID` ID procesu testowego. Użyj PowerShell 7 (`NATIVE_PWSH`) i WebView2 CDP na porcie `9224`. Uruchom `node scripts/smoke-tray.mjs`, aby sprawdzić ukrywanie, przywracanie, pauzę, ustawienia i wyjście. Testuj macOS i Linux na odpowiednich systemach.

[smoke-tray.mjs](../../scripts/smoke-tray.mjs) · [native-tray-menu.ps1](../../scripts/native-tray-menu.ps1)

[tray.rs](../../src-tauri/src/tray.rs) · [lib.rs](../../src-tauri/src/lib.rs) · [Tauri](https://v2.tauri.app/learn/system-tray/)

---

[Русский](../ru/TRAY.md) · [English](../en/TRAY.md) · [Українська](../uk/TRAY.md) · [Deutsch](../de/TRAY.md) · [Français](../fr/TRAY.md) · [Español](../es/TRAY.md) · [Português](../pt/TRAY.md) · [Italiano](../it/TRAY.md) · [Nederlands](../nl/TRAY.md) · **Polski** · [Română](../ro/TRAY.md) · [日本語](../ja/TRAY.md) · [한국어](../ko/TRAY.md) · [中文](../zh/TRAY.md)
