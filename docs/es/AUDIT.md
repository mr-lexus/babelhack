# Historial de auditorías de Babel Hack

[← Documentación](README.md)

Estos resultados corresponden a las compilaciones revisadas. Consulta [GitHub Actions](https://github.com/mr-lexus/babelhack/actions) para ver las últimas pruebas y la [arquitectura](ARCHITECTURE.md) para conocer el funcionamiento actual.

## Correcciones de la versión 0.8.0

- Si falla la lectura del perfil, se bloquea la escritura incluso al mover una ventana. Solo se crea un perfil si falta el archivo.
- Un fallo definitivo del reconocimiento libera el dispositivo de audio. Tras una desconexión, el texto sin traducir queda detrás de las frases anteriores y el aviso sigue visible.
- Al borrar la última sesión se vacían ambas ventanas. La búsqueda incluye el archivo. Cada frase nueva actualiza un solo resumen sin volver a leer el directorio.
- La bandeja y ambas ventanas indican el fin de la demostración. Playwright usa el puerto 1422, mientras que Vite y Tauri usan el 1430.

### Windows x64 · 20 de diciembre de 2026

Se compilaron la interfaz web y la versión de depuración de escritorio. Pasaron 41 pruebas de Rust, 32 de Playwright (Chromium, WebKit, axe), Clippy, rustfmt y Prettier. Con un perfil aislado se comprobaron manualmente ambas ventanas, los controles de la demostración, la búsqueda, la cancelación del borrado y la salida.

Se omitieron siete pruebas de integración. Quedaron pendientes los escenarios completos de WebView2 CDP y de la bandeja, el borrado efectivo del último registro en la aplicación, los instaladores, macOS y Linux.

## Dependencias

En la versión 0.7.0 y en la revisión posterior, `npm audit` no detectó problemas. OSV revisó 609 paquetes del registro cada vez. Los avisos de fin de mantenimiento pasaron de seis (`proc-macro-error`, `unic-*` (5)) a diez (se añadieron `chrono`, `zbus_names`, `zvariant`, `zvariant_derive`). El [analizador](../../scripts/audit-rust-dependencies.py) excluye la versión local de [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md) con la corrección de [RUSTSEC-2024-0429](https://rustsec.org/advisories/RUSTSEC-2024-0429.html).

Tras cambiar Cargo.lock en Windows, ejecuta `cargo tree --locked --manifest-path src-tauri/Cargo.toml -p cpal --depth 1`. Con `cpal 0.18.1` funcionaron `windows` y `windows-core` en la versión 0.62.2. La combinación con `windows-core` 0.61.2 producía E0277 y E0599.

## Versión 0.2 · 3 de octubre de 2026

Una cola FIFO limitada preservaba las frases definitivas, incluidas las repeticiones. La sesión disponía de ocho segundos para cerrarse. Si fallaba la traducción, se conservaba el original. Cada clave se migraba por separado. La actualización de rustls de 0.23.43 a 0.23.45 corrigió [RUSTSEC-2026-0285](https://rustsec.org/advisories/RUSTSEC-2026-0285.html).

Pasaron 29 pruebas de Rust, tres integraciones por separado y siete pruebas de Playwright. Se generaron EXE y NSIS para Windows x64. Una breve muestra sintética solo confirmó la conexión con las API. El informe también recogió [RUSTSEC-2024-0370](https://rustsec.org/advisories/RUSTSEC-2024-0370.html) y [RUSTSEC-2025-0100](https://rustsec.org/advisories/RUSTSEC-2025-0100.html).

[OpenAI](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-5.2) · [Deepgram](https://developers.deepgram.com/reference/speech-to-text/listen-streaming) · [CloseStream](https://developers.deepgram.com/docs/close-stream) · [KeepAlive](https://developers.deepgram.com/docs/audio-keep-alive)

[Informe completo en ruso](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/AUDIT.md)

---

[Русский](../ru/AUDIT.md) · [English](../en/AUDIT.md) · [Українська](../uk/AUDIT.md) · [Deutsch](../de/AUDIT.md) · [Français](../fr/AUDIT.md) · **Español** · [Português](../pt/AUDIT.md) · [Italiano](../it/AUDIT.md) · [Nederlands](../nl/AUDIT.md) · [Polski](../pl/AUDIT.md) · [Română](../ro/AUDIT.md) · [日本語](../ja/AUDIT.md) · [한국어](../ko/AUDIT.md) · [中文](../zh/AUDIT.md)
