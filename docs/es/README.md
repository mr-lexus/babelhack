# Babel Hack · Subtítulos para vídeos y llamadas

[Русский](../ru/README.md) · [English](../en/README.md) · [Українська](../uk/README.md) · [Deutsch](../de/README.md) · [Français](../fr/README.md) · **Español** · [Português](../pt/README.md) · [Italiano](../it/README.md) · [Nederlands](../nl/README.md) · [Polski](../pl/README.md) · [Română](../ro/README.md) · [日本語](../ja/README.md) · [한국어](../ko/README.md) · [中文](../zh/README.md)

Babel Hack transcribe el habla del audio del sistema y muestra la traducción en una ventana encima de las demás aplicaciones.

**[Descargar](https://github.com/mr-lexus/babelhack/releases/latest)** · [Demo de audio](https://mr-lexus.github.io/babelhack/es.html) · [Instalación · Windows, macOS, Linux](PLATFORMS.md) · [Seguridad](SECURITY.md)

Hay 14 idiomas en los ajustes. El reconocimiento depende del modelo de Deepgram. La interfaz de la aplicación está en ruso por ahora. La traducción en directo requiere tus propias claves de API de Deepgram y OpenAI. Cada servicio factura por separado. La suscripción a ChatGPT no cubre el uso de la API.

## Primeros pasos

1. Instala la versión para tu sistema. Pulsa «Демо» para ver un ejemplo sin claves de API. Pulsa **Завершить** para cerrar la demostración, incluso después de la última frase.
2. En «Настройки», añade las claves de Deepgram y OpenAI. Elige los idiomas y el dispositivo de reproducción.
3. Pulsa **Сохранить настройки** para guardar. Los cambios de idioma, modelo, dispositivo e historial se aplican en la siguiente sesión.
4. Vuelve a **Живой перевод**, reproduce un vídeo y pulsa **Начать перевод**.
5. **Пауза** interrumpe la captura. Aún pueden aparecer frases ya recibidas. Pulsa **Завершить** para terminar.

![Subtítulos para vídeos y llamadas](../images/babelhack-demo.png)

## Uso de los subtítulos

- El botón **Окно субтитров** muestra u oculta los subtítulos. También puedes usar Ctrl+Alt+T en Windows y X11 o ⌘⌥T en macOS. En Wayland usa el botón.
- Arrastra la barra superior para mover la ventana o la esquina inferior derecha para cambiar su tamaño. En los ajustes, **Вернуть окно в центр** restaura el tamaño inicial y centra la ventana. En Wayland el compositor decide la posición.
- En **Настройки** puedes ajustar la fuente de los subtítulos, añadir términos al glosario y elegir los modelos. Los predeterminados son Deepgram `nova-3` y OpenAI `gpt-4.1-mini`.
- Busca en el original y la traducción. Exporta la sesión en TXT, Markdown o JSON.
- ¿No aparece texto? Comprueba el indicador de audio y el volumen del reproductor. Revisa el idioma hablado y las claves de API en los ajustes. Abre **Диагностика подключения** para ver la latencia, las frases en cola y los paquetes de audio perdidos.

**¿Qué escucha Babel Hack?** Todo el sonido de la salida elegida, incluidas las notificaciones. No se puede aislar una aplicación. El micrófono no se utiliza.

**¿Por qué cambia el texto?** La transcripción se ajusta mientras la persona habla. El retraso depende de la longitud de la frase y de la red. Puede haber errores de traducción.

**¿Funciona sin conexión?** La traducción en directo requiere conexión con Deepgram y OpenAI. La demo y el historial guardado funcionan sin conexión.

**¿Dónde se guardan mis datos?** La aplicación no guarda el audio. El historial se almacena localmente sin cifrar. Puedes desactivarlo. Las claves se guardan en Credential Manager, Keychain o Secret Service.

[Bandeja del sistema](TRAY.md) · [Foro · Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Informar de un error](CONTRIBUTING.md)

## Desarrollo

- [Cómo contribuir](CONTRIBUTING.md) · [Arquitectura](ARCHITECTURE.md) · [Traducción en tiempo real](LIVE_TRANSLATION.md)
- [Sitio web del proyecto](WEBSITE.md) · [Publicar una versión](RELEASING.md) · [GitHub Actions](https://github.com/mr-lexus/babelhack/actions/workflows/desktop.yml)

## Historia del proyecto

- [Historial de cambios](CHANGELOG.md) · [0.8.0](releases/0.8.0.md) · [0.7.0](releases/0.7.0.md)
- [Pruebas y auditorías](AUDIT.md) · [Comparativa de productos](COMPETITORS.md) · [Archivo de sincronización](legacy/README.md)

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE) · [Babel Hack](../../README.md)
