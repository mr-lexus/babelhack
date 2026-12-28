# Archivo de Interview Translator

[← Documentación](../README.md)

Estas notas describen el antiguo prototipo para Windows. La [arquitectura de Babel Hack](../ARCHITECTURE.md) explica el código actual.

## Por qué podían desaparecer los subtítulos

WASAPI proporcionaba a Deepgram audio mono de 16 kHz. El planificador daba prioridad a la revisión más reciente. Los fragmentos traducidos por OpenAI pasaban por Rust y Tauri hasta la ventana superpuesta de React.

Una revisión podía borrar el borrador antes de recibir `Done`. Los eventos perdidos dejaban texto obsoleto. La reconexión vaciaba el búfer de audio. Las líneas se recortaban a 300 caracteres.

## Siete cambios previstos y sus resultados según el informe

1. Numerar los lotes `Delta` con `seq` y comprobar la cantidad al recibir `Done`. Los avisos revelaban posibles pérdidas.
2. Permitir 30 segundos para abrir el flujo de OpenAI y 10 segundos entre fragmentos.
3. Omitir borradores idénticos en `current` y conservar las correcciones definitivas.
4. Atenuar la revisión anterior durante 200 ms.
5. Agrupar los tokens hasta llegar a 50 caracteres o a un salto de línea. Enviar el resto al finalizar o al agotarse el tiempo.
6. Señalar el cierre. El plan concedía cinco segundos. El prototipo cancelaba las tareas tras solo 100 ms.
7. Consultar `get_overlay_state` cada cinco segundos. La función provisional devolvía `None` y no podía recuperar el texto.

El informe dejó pendientes el cierre coordinado, la recuperación del estado y las pruebas de carga. Hoy Babel Hack obtiene instantáneas con número de versión mediante [`get_session_state`](../../../src/session-store.ts).

## Originales en ruso con código

[Análisis](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/ANALYSIS.md) · [Plan de implementación](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_PLAN.md) · [Informe de resultados](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_COMPLETED.md)

---

[Русский](../../ru/legacy/README.md) · [English](../../en/legacy/README.md) · [Українська](../../uk/legacy/README.md) · [Deutsch](../../de/legacy/README.md) · [Français](../../fr/legacy/README.md) · **Español** · [Português](../../pt/legacy/README.md) · [Italiano](../../it/legacy/README.md) · [Nederlands](../../nl/legacy/README.md) · [Polski](../../pl/legacy/README.md) · [Română](../../ro/legacy/README.md) · [日本語](../../ja/legacy/README.md) · [한국어](../../ko/legacy/README.md) · [中文](../../zh/legacy/README.md)
