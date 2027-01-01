# Arquitectura de Babel Hack

[← Documentación](README.md)

En Tauri 2, el código Rust gestiona una sola sesión. Las ventanas principal y de subtítulos reciben su estado mediante mensajes tipados. Ambas usan React 18, TypeScript y Vite.

Cada sesión utiliza dos perfiles. Deepgram y Vosk envían texto en tiempo real. Whisper y Audio Transcriptions procesan fragmentos. La aplicación inicia los motores locales elegidos antes de capturar el audio.

```text
WASAPI / CoreAudio Process Tap / PulseAudio monitor
  → PCM (mono, 16 kHz, 50 × 40 ms) → Deepgram | Vosk | Whisper | Audio Transcriptions
  → TranscriptReconciler → FIFO (32) + watch (1)
  → Chat Completions (SSE | JSON) → Runtime
  → session-state / history-changed → React
```

| Código | Qué comprobar |
| --- | --- |
| [audio.rs](../../src-tauri/src/audio.rs) · [macos_tap.rs](../../src-tauri/src/macos_tap.rs) · [platform.rs](../../src-tauri/src/platform.rs) | La captura usa el ID de la salida elegida. Linux utiliza su monitor de PulseAudio o PipeWire. En macOS, CoreAudio capta solo la reproducción incluso con auriculares con micrófono. Si falta la salida, aparece un error. |
| [recognition.rs](../../src-tauri/src/recognition.rs) · [dg.rs](../../src-tauri/src/dg.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) | El cliente tiene 15 s para conectarse a Deepgram y 2 s para enviar mensajes. Tras 3 s de inactividad envía `KeepAlive`. Ante fallos temporales espera de 2 a 16 s. El octavo fallo consecutivo detiene el reconocimiento. El audio perdido no se recupera. |
| [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) | Solo hay una solicitud en curso. Hasta 32 pasajes confirmados esperan en orden. Se conserva el borrador más reciente. Si se llena la cola, se detiene el reconocimiento y se marca el original. Tras 10 000 pasajes, inicie otra sesión. |
| [runtime.rs](../../src-tauri/src/runtime.rs) · [session-store.ts](../../src/session-store.ts) · [Overlay.tsx](../../src/Overlay.tsx) | Cada ventana se suscribe antes de consultar el estado y descarta versiones antiguas. La ventana principal revisa el estado cada 600 ms y la de subtítulos cada 2 s para recuperar cambios perdidos. Los ID estables y las referencias compartidas permiten a React omitir las líneas sin cambios. |

## Ciclo de la sesión y almacenamiento

`AppState` contiene la `Session` activa y el `Runtime` compartido. La pausa libera el dispositivo mientras terminan las traducciones pendientes. Al reanudar, se abre la misma salida. Al detener la sesión, se libera la salida y se envía `CloseStream` (Deepgram). El reconocimiento y la traducción disponen de 8 s en total. Se cancelan las tareas restantes y se marcan las entradas incompletas.

La aplicación guarda ajustes e historial en un archivo temporal, lo sincroniza y lo renombra. Si falta `config.json`, usa valores predeterminados. Un error de lectura impide iniciar la sesión y sobrescribir el perfil. Cada clave antigua se conserva hasta que se transfiere al almacén del sistema. `sessions/<id>.json` queda sin cifrar. La demo y las sesiones sin guardar permanecen en memoria. El audio no se graba en disco.

[providers.rs](../../src-tauri/src/providers.rs) · [engines.rs](../../src-tauri/src/engines.rs) · [model_files.rs](../../src-tauri/src/model_files.rs) · [Connection.tsx](../../src/Connection.tsx) · [ModelPicker.tsx](../../src/ModelPicker.tsx)

[lib.rs](../../src-tauri/src/lib.rs) · [history.rs](../../src-tauri/src/history.rs) · [config.rs](../../src-tauri/src/config.rs) · [secure.rs](../../src-tauri/src/secure.rs) · [metrics.rs](../../src-tauri/src/metrics.rs)

[api.ts](../../src/api.ts) · [App.tsx](../../src/App.tsx) · [Settings.tsx](../../src/Settings.tsx) · [hooks.ts](../../src/hooks.ts) · [Transcript.tsx](../../src/Transcript.tsx) · [export.ts](../../src/export.ts)

[Cómo se forman los subtítulos en directo](LIVE_TRANSLATION.md) · [Bandeja del sistema](TRAY.md)

---

[Русский](../ru/ARCHITECTURE.md) · [English](../en/ARCHITECTURE.md) · [Українська](../uk/ARCHITECTURE.md) · [Deutsch](../de/ARCHITECTURE.md) · [Français](../fr/ARCHITECTURE.md) · **Español** · [Português](../pt/ARCHITECTURE.md) · [Italiano](../it/ARCHITECTURE.md) · [Nederlands](../nl/ARCHITECTURE.md) · [Polski](../pl/ARCHITECTURE.md) · [Română](../ro/ARCHITECTURE.md) · [日本語](../ja/ARCHITECTURE.md) · [한국어](../ko/ARCHITECTURE.md) · [中文](../zh/ARCHITECTURE.md)
