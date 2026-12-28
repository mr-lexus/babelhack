# Icône de la zone de notification

[← Documentation](README.md)

Masquer la fenêtre conserve la session, les sous-titres et les réglages non enregistrés. Sous Windows, un clic gauche sur l’icône restaure la fenêtre, un clic droit ouvre le menu. Sous macOS et Linux, cliquez sur l’icône et choisissez **Показать окно** (afficher la fenêtre). Le menu gère la traduction, les sous-titres et les réglages. La capture démarre uniquement sur demande.

`close_to_tray` est activé par défaut sous Windows et macOS, désactivé sous Linux. Linux peut nécessiter une extension AppIndicator. `minimize_to_tray` est indépendant et désactivé par défaut. Si la création de l’icône échoue, fermeture et réduction fonctionnent normalement. Sous macOS, l’icône du Dock disparaît aussi.

Après la démo, choisissez **Завершить сессию** (terminer la session). **Выйти из приложения** (quitter l’application) et la commande système Quitter arrêtent la capture, attendent les tâches en cours et sauvegardent l’historique si cette option est active. Plusieurs demandes ne déclenchent qu’un seul arrêt.

## Vérification

Sous Windows, utilisez uniquement un profil de démo isolé. Définissez `NATIVE_TEST_PROFILE=1` et donnez à `NATIVE_TEST_PID` l’identifiant du processus de test. Utilisez PowerShell 7 (`NATIVE_PWSH`) et WebView2 CDP sur le port `9224`. Lancez `node scripts/smoke-tray.mjs` pour vérifier le masquage, la restauration, la pause, les réglages et la sortie. Testez macOS et Linux sur les systèmes correspondants.

[smoke-tray.mjs](../../scripts/smoke-tray.mjs) · [native-tray-menu.ps1](../../scripts/native-tray-menu.ps1)

[tray.rs](../../src-tauri/src/tray.rs) · [lib.rs](../../src-tauri/src/lib.rs) · [Tauri](https://v2.tauri.app/learn/system-tray/)

---

[Русский](../ru/TRAY.md) · [English](../en/TRAY.md) · [Українська](../uk/TRAY.md) · [Deutsch](../de/TRAY.md) · **Français** · [Español](../es/TRAY.md) · [Português](../pt/TRAY.md) · [Italiano](../it/TRAY.md) · [Nederlands](../nl/TRAY.md) · [Polski](../pl/TRAY.md) · [Română](../ro/TRAY.md) · [日本語](../ja/TRAY.md) · [한국어](../ko/TRAY.md) · [中文](../zh/TRAY.md)
