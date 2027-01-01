# Seguridad · Babel Hack

[← Documentación](README.md)

**[Informar de una vulnerabilidad en privado](https://github.com/mr-lexus/babelhack/security/advisories/new)**

Indica la versión, los pasos para reproducirla y el impacto posible. Si el formulario no está disponible, pide un canal privado en [Issues](https://github.com/mr-lexus/babelhack/issues/new/choose) sin dar detalles. No publiques claves, perfiles ni conversaciones. Las correcciones se distribuyen en las nuevas versiones de la serie 0.x actual.

## ¿Qué escucha Babel Hack?

Todo el sonido de la salida elegida, incluidas las notificaciones. No se puede aislar una aplicación. El micrófono no se utiliza.

El reconocedor recibe el audio. En modo híbrido con reconocimiento local, el traductor en la nube recibe el texto, el contexto y el glosario. Comprueba los dos destinos. La clave queda vinculada al perfil, la dirección, el protocolo y el modo de autenticación. Un servidor local también puede reenviar datos.

## ¿Dónde se guardan mis datos?

La aplicación no guarda el audio. El historial se almacena localmente sin cifrar. Puedes desactivarlo. Las claves se guardan en Credential Manager, Keychain o Secret Service. El historial está activado de forma predeterminada.

La demo EN → RU no llama a las API ni guarda el historial. En directo, el tratamiento de los datos depende de tus cuentas con los proveedores. Desmarca **Guardar historial en el equipo** antes de empezar para desactivar el historial. Pulsa **Guardar ajustes** para guardar. Borrar una sesión conserva los archivos exportados.

## Perfil y actualizaciones

Sal desde la bandeja del sistema antes de actualizar. No ejecutes dos versiones con el mismo perfil. Se mantienen las rutas y el espacio de nombres de las claves de Interview Translator. Para cambiar de carpeta, define una ruta absoluta en `BABELHACK_DATA_DIR` o en la variable anterior `INTERVIEW_TRANSLATOR_DATA_DIR`. El almacén de claves no cambia.

| Sistema operativo | `config.json` · `sessions/` · `app.log` · `models/` |
| --- | --- |
| Windows | `%APPDATA%\interview-translator` |
| macOS | `~/Library/Application Support/interview-translator` |
| Linux | `$XDG_CONFIG_HOME/interview-translator` / `~/.config/interview-translator` |

[Instalación · SHA256SUMS.txt](PLATFORMS.md) · [Bandeja del sistema](TRAY.md)

## Comprobar dependencias

`npm audit` · [audit-rust-dependencies.py](../../scripts/audit-rust-dependencies.py) · [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md) · [Pruebas y auditorías](AUDIT.md)

---

[Русский](../ru/SECURITY.md) · [English](../en/SECURITY.md) · [Українська](../uk/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [Français](../fr/SECURITY.md) · **Español** · [Português](../pt/SECURITY.md) · [Italiano](../it/SECURITY.md) · [Nederlands](../nl/SECURITY.md) · [Polski](../pl/SECURITY.md) · [Română](../ro/SECURITY.md) · [日本語](../ja/SECURITY.md) · [한국어](../ko/SECURITY.md) · [中文](../zh/SECURITY.md)
