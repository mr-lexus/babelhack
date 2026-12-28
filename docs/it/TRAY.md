# Area di notifica

[← Documentazione](README.md)

Nascondere la finestra mantiene la sessione, i sottotitoli e le impostazioni non salvate. Su Windows, un clic sinistro sull’icona ripristina la finestra e un clic destro apre il menu. Su macOS e Linux, fare clic sull’icona e scegliere **Показать окно** (mostra finestra). Il menu controlla traduzione, sottotitoli e impostazioni. L’acquisizione inizia solo su richiesta.

`close_to_tray` è attivo per impostazione predefinita su Windows e macOS e disattivato su Linux. Linux può richiedere un’estensione AppIndicator. `minimize_to_tray` è indipendente e inizialmente disattivato. Se la creazione dell’icona fallisce, chiusura e riduzione a icona funzionano normalmente. Su macOS scompare anche l’icona del Dock.

Dopo la demo, scegliere **Завершить сессию** (termina sessione). **Выйти из приложения** (esci dall’app) e il comando di uscita del sistema fermano l’acquisizione, attendono le attività in corso e salvano la cronologia se abilitata. Richieste ripetute avviano una sola procedura di uscita.

## Verifica

Su Windows usare solo un profilo di demo isolato. Impostare `NATIVE_TEST_PROFILE=1` e assegnare a `NATIVE_TEST_PID` l’ID del processo di prova. Usare PowerShell 7 (`NATIVE_PWSH`) e WebView2 CDP sulla porta `9224`. Eseguire `node scripts/smoke-tray.mjs` per verificare occultamento, ripristino, pausa, impostazioni e uscita. Verificare macOS e Linux sui rispettivi sistemi.

[smoke-tray.mjs](../../scripts/smoke-tray.mjs) · [native-tray-menu.ps1](../../scripts/native-tray-menu.ps1)

[tray.rs](../../src-tauri/src/tray.rs) · [lib.rs](../../src-tauri/src/lib.rs) · [Tauri](https://v2.tauri.app/learn/system-tray/)

---

[Русский](../ru/TRAY.md) · [English](../en/TRAY.md) · [Українська](../uk/TRAY.md) · [Deutsch](../de/TRAY.md) · [Français](../fr/TRAY.md) · [Español](../es/TRAY.md) · [Português](../pt/TRAY.md) · **Italiano** · [Nederlands](../nl/TRAY.md) · [Polski](../pl/TRAY.md) · [Română](../ro/TRAY.md) · [日本語](../ja/TRAY.md) · [한국어](../ko/TRAY.md) · [中文](../zh/TRAY.md)
