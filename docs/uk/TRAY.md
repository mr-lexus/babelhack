# Системний трей

[← Документація](README.md)

Якщо сховати вікно, сеанс і субтитри працюють далі, а незбережені налаштування залишаються у формі. У Windows ліва кнопка миші на піктограмі повертає вікно, права відкриває меню. У macOS і Linux натисніть піктограму й виберіть **Показати вікно**. Меню керує перекладом, субтитрами й налаштуваннями. Захоплення починається лише за вашою командою.

Типово `close_to_tray` увімкнено у Windows і macOS, вимкнено в Linux. У Linux може знадобитися розширення AppIndicator. Окреме налаштування `minimize_to_tray` типово вимкнено. Якщо створити трей не вдалося, закриття й згортання працюють як завжди. У macOS разом із вікном зникає піктограма Dock.

Після демо виберіть **Завершити сеанс**. Команда **Вийти з програми** і системний вихід зупиняють захоплення, чекають завершення завдань і зберігають історію, якщо це ввімкнено. Повторний запит не запускає процедуру вдруге.

## Перевірка

У Windows використовуйте лише окремий тестовий профіль із демо. Задайте `NATIVE_TEST_PROFILE=1` і вкажіть у `NATIVE_TEST_PID` ID тестового процесу. Потрібні PowerShell 7 (`NATIVE_PWSH`) і WebView2 CDP на порту `9224`. Запустіть `node scripts/smoke-tray.mjs` для перевірки приховування, повернення, паузи, налаштувань і виходу. macOS і Linux перевіряйте на відповідних системах.

[smoke-tray.mjs](../../scripts/smoke-tray.mjs) · [native-tray-menu.ps1](../../scripts/native-tray-menu.ps1)

[tray.rs](../../src-tauri/src/tray.rs) · [lib.rs](../../src-tauri/src/lib.rs) · [Tauri](https://v2.tauri.app/learn/system-tray/)

---

[Русский](../ru/TRAY.md) · [English](../en/TRAY.md) · **Українська** · [Deutsch](../de/TRAY.md) · [Français](../fr/TRAY.md) · [Español](../es/TRAY.md) · [Português](../pt/TRAY.md) · [Italiano](../it/TRAY.md) · [Nederlands](../nl/TRAY.md) · [Polski](../pl/TRAY.md) · [Română](../ro/TRAY.md) · [日本語](../ja/TRAY.md) · [한국어](../ko/TRAY.md) · [中文](../zh/TRAY.md)
