# Babel Hack · Subtítulos para vídeos y llamadas

[Русский](../ru/README.md) · [English](../en/README.md) · [Українська](../uk/README.md) · [Deutsch](../de/README.md) · [Français](../fr/README.md) · **Español** · [Português](../pt/README.md) · [Italiano](../it/README.md) · [Nederlands](../nl/README.md) · [Polski](../pl/README.md) · [Română](../ro/README.md) · [日本語](../ja/README.md) · [한국어](../ko/README.md) · [中文](../zh/README.md)

Babel Hack transcribe el habla del audio del sistema y muestra la traducción en una ventana encima de las demás aplicaciones.

**[Descargar](https://github.com/mr-lexus/babelhack/releases/latest)** · [Demo de audio](https://mr-lexus.github.io/babelhack/es.html) · [Instalación · Windows, macOS, Linux](PLATFORMS.md) · [Seguridad](SECURITY.md)

Puedes elegir entre 14 idiomas para el reconocimiento de voz y la traducción. Los pares disponibles dependen de los modelos elegidos.

Elige uno de los 14 idiomas en **Ajustes → Idioma de la interfaz**. La aplicación recuerda tu elección al reiniciarse y mantiene los idiomas de reconocimiento y traducción.

> Si la interfaz está en ruso · **Настройки → Язык интерфейса → Español → Сохранить настройки**

## Primeros pasos

1. Instala la versión para tu sistema. Pulsa «Demo» para ver un ejemplo sin claves de API. Pulsa **Finalizar** para cerrar la demostración, incluso después de la última frase.
2. Abre **Ajustes** y elige los idiomas y el dispositivo de salida. Selecciona un perfil para **Reconocimiento de voz** y otro para **Traducción de texto**.
3. Pulsa **Guardar ajustes** para guardar. Los cambios en los idiomas de reconocimiento y traducción, el modelo, el dispositivo y el historial se aplican en la siguiente sesión.
4. Vuelve a **Traducción en vivo**, reproduce un vídeo y pulsa **Iniciar traducción**.
5. **Pausar** interrumpe la captura. Aún pueden aparecer frases ya recibidas. Pulsa **Finalizar** para terminar.

![Subtítulos para vídeos y llamadas](../images/babelhack-demo.png)

## Conexiones

Elige una plantilla con **+ Añadir**. Para un servicio en la nube, abre **Opciones** e indica la URL completa del método, el modelo y tu clave API (BYOK). Para servidores sin autenticación, elige **Sin clave**. Prueba cada perfil con **Comprobar**. El servicio puede cobrar la prueba.

Para que la aplicación ejecute los modelos locales, instala [Babel Hack Engines](PLATFORMS.md#babel-hack-engines). Añade **Whisper en este equipo** y **Traducción en este equipo**. Descarga los modelos o selecciona **Mi archivo** (Whisper GGML para la voz y GGUF para el texto). La CPU puede introducir retrasos. Para usar la GPU necesitas una compilación compatible.

El reconocedor recibe el audio. En modo híbrido con reconocimiento local, el traductor en la nube recibe el texto, el contexto y el glosario. Comprueba los dos destinos. La clave queda vinculada al perfil, la dirección, el protocolo y el modo de autenticación. Un servidor local también puede reenviar datos.

## Uso de los subtítulos

- El botón **Ventana de subtítulos** muestra u oculta los subtítulos. También puedes usar Ctrl+Alt+T en Windows y X11 o ⌘⌥T en macOS. En Wayland usa el botón.
- Arrastra la barra superior para mover la ventana o la esquina inferior derecha para cambiar su tamaño. En los ajustes, **Centrar la ventana** restaura el tamaño inicial y centra la ventana. En Wayland el compositor decide la posición.
- En **Ajustes** puedes ajustar la fuente de los subtítulos, añadir términos al glosario y elegir los modelos. Los predeterminados son Deepgram `nova-3` y OpenAI `gpt-4.1-mini`.
- Busca en el original y la traducción. Exporta la sesión en TXT, Markdown o JSON.
- ¿No aparece texto? Comprueba el indicador de audio y el volumen del reproductor. Revisa el idioma hablado y ambos perfiles en los ajustes. Abre **Diagnóstico de conexión** para ver la latencia, las frases en cola y los paquetes de audio perdidos.

**¿Qué escucha Babel Hack?** Todo el sonido de la salida elegida, incluidas las notificaciones. No se puede aislar una aplicación. El micrófono no se utiliza.

**¿Por qué cambia el texto?** La transcripción se ajusta mientras la persona habla. El retraso depende de la longitud de la frase y de la red. Puede haber errores de traducción.

**¿Funciona sin conexión?** Sí, una vez instalados los dos modelos y motores locales, si los servidores que utilizas funcionan sin la nube. La demo y el historial también funcionan sin conexión.

**¿Dónde se guardan mis datos?** La aplicación no guarda el audio. El historial se almacena localmente sin cifrar. Puedes desactivarlo. Las claves se guardan en Credential Manager, Keychain o Secret Service.

[Bandeja del sistema](TRAY.md) · [Foro · Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Informar de un error](CONTRIBUTING.md)

## Desarrollo

- [Cómo contribuir](CONTRIBUTING.md) · [Arquitectura](ARCHITECTURE.md) · [Traducción en tiempo real](LIVE_TRANSLATION.md)
- [Sitio web del proyecto](WEBSITE.md) · [Publicar una versión](RELEASING.md) · [GitHub Actions](https://github.com/mr-lexus/babelhack/actions/workflows/desktop.yml)

## Historia del proyecto

- [Historial de cambios](CHANGELOG.md) · [0.9.0](releases/0.9.0.md) · [0.8.0](releases/0.8.0.md) · [0.7.0](releases/0.7.0.md)
- [Pruebas y auditorías](AUDIT.md) · [Comparativa de productos](COMPETITORS.md) · [Archivo de sincronización](legacy/README.md)

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE) · [Babel Hack](../../README.md)
