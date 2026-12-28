# Bandeja del sistema

[← Documentación](README.md)

Al ocultar la ventana se mantienen la sesión, los subtítulos y los ajustes sin guardar. En Windows, un clic izquierdo en el icono restaura la ventana y el derecho abre el menú. En macOS y Linux, pulse el icono y elija **Показать окно** (mostrar ventana). El menú controla la traducción, los subtítulos y los ajustes. La captura solo se inicia a petición del usuario.

`close_to_tray` está activado de forma predeterminada en Windows y macOS y desactivado en Linux. Linux puede requerir una extensión AppIndicator. `minimize_to_tray` es independiente y está desactivado de inicio. Si no se crea el icono, cerrar y minimizar funcionan como de costumbre. En macOS también se oculta el icono del Dock.

Tras la demo, elija **Завершить сессию** (finalizar sesión). **Выйти из приложения** (salir de la aplicación) y la orden de salida del sistema detienen la captura, esperan las tareas en curso y guardan el historial si está habilitado. Varias solicitudes de salida producen un solo cierre.

## Comprobación

En Windows use solo un perfil de demo aislado. Defina `NATIVE_TEST_PROFILE=1` y asigne a `NATIVE_TEST_PID` el ID del proceso de prueba. Use PowerShell 7 (`NATIVE_PWSH`) y WebView2 CDP en el puerto `9224`. Ejecute `node scripts/smoke-tray.mjs` para comprobar la ocultación, restauración, pausa, ajustes y salida. Pruebe macOS y Linux en sus propios sistemas.

[smoke-tray.mjs](../../scripts/smoke-tray.mjs) · [native-tray-menu.ps1](../../scripts/native-tray-menu.ps1)

[tray.rs](../../src-tauri/src/tray.rs) · [lib.rs](../../src-tauri/src/lib.rs) · [Tauri](https://v2.tauri.app/learn/system-tray/)

---

[Русский](../ru/TRAY.md) · [English](../en/TRAY.md) · [Українська](../uk/TRAY.md) · [Deutsch](../de/TRAY.md) · [Français](../fr/TRAY.md) · **Español** · [Português](../pt/TRAY.md) · [Italiano](../it/TRAY.md) · [Nederlands](../nl/TRAY.md) · [Polski](../pl/TRAY.md) · [Română](../ro/TRAY.md) · [日本語](../ja/TRAY.md) · [한국어](../ko/TRAY.md) · [中文](../zh/TRAY.md)
