# Cómo se forman los subtítulos en directo

[← Documentación](README.md)

El procesamiento comienza tras unos 480 ms de silencio o 10 s de habla continua. SSE entrega texto por partes y JSON devuelve una respuesta completa. Si la prueba de dos segundos tarda más de dos segundos, prueba con un modelo más pequeño.

**Deepgram** · `is_final` confirma un fragmento de voz. `speech_final` y `UtteranceEnd` por sí solos no cierran una oración. Otra frase independiente o 650 ms sin texto confirman un posible final. En los demás casos se esperan 1800 ms. Un resultado provisional abierto bloquea el temporizador. Las abreviaturas y las pausas largas pueden confundir al sistema.

A partir de 72 palabras o 600 caracteres, el pasaje se cierra al final de un paquete confirmado. Si se pierde la conexión, se traduce la parte confirmada y se marca por separado el resto provisional.

**SSE** · Los borradores se solicitan a partir de 3 palabras o 16 caracteres, con al menos 750 ms de intervalo. El traductor recibe el pasaje, el contexto anterior, el glosario y el borrador pertinente. Una corrección cancela la solicitud obsoleta. Si coincide, el borrador puede servir como traducción definitiva. Se muestran palabras enteras cada 80 ms aproximadamente, salvo las dos últimas palabras o cuatro caracteres CJK. Un inicio reformulado aparece al completarse la respuesta.

Cada borrador dispone de 5 s. La traducción definitiva tiene 10 s por intento y un único reintento tras 250 ms si se agota el tiempo, falla la red o se recibe HTTP 5xx. Una respuesta vacía o un flujo sin `finish_reason: "stop"` indican un fallo. El original queda marcado en su lugar. La siguiente traducción correcta elimina el aviso.

[stream.rs](../../src-tauri/src/recognition/stream.rs) · [segments.rs](../../src-tauri/src/recognition/segments.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) · [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) · [runtime.rs](../../src-tauri/src/runtime.rs)

## Comprobación

`npm run test:rust` comprueba la lógica sin conexión y `npm test` comprueba los subtítulos y el desplazamiento. La prueba opcional de Windows envía voz sintética a Deepgram y texto a OpenAI con las claves guardadas. **Ambos servicios pueden cobrar estas llamadas.** Revise `artifacts/coherent-audio-replay.json` para detectar palabras omitidas o repetidas.

```powershell
powershell -NoProfile -File scripts/generate-smoke-audio.ps1 -Coherent
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib live_coherent_audio_pipeline -- --ignored --nocapture
```

En una prueba anterior de `live_coherent_sentence_replay` con texto, cinco fragmentos dieron un borrador a los 1110 ms y una oración completa a los 11 934 ms. Otra prueba con audio convirtió cuatro paquetes confirmados en dos oraciones en 18,56 s, incluida la reproducción. La latencia real varía.

## Lecturas complementarias

[Deepgram](https://developers.deepgram.com/docs/understand-endpointing-interim-results) · [Google Translate](https://research.google/blog/stabilizing-live-speech-translation-in-google-translate/) · [Amazon Transcribe](https://docs.aws.amazon.com/transcribe/latest/dg/streaming-partial-results.html) · [Azure Speech](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/captioning-concepts)

---

[Русский](../ru/LIVE_TRANSLATION.md) · [English](../en/LIVE_TRANSLATION.md) · [Українська](../uk/LIVE_TRANSLATION.md) · [Deutsch](../de/LIVE_TRANSLATION.md) · [Français](../fr/LIVE_TRANSLATION.md) · **Español** · [Português](../pt/LIVE_TRANSLATION.md) · [Italiano](../it/LIVE_TRANSLATION.md) · [Nederlands](../nl/LIVE_TRANSLATION.md) · [Polski](../pl/LIVE_TRANSLATION.md) · [Română](../ro/LIVE_TRANSLATION.md) · [日本語](../ja/LIVE_TRANSLATION.md) · [한국어](../ko/LIVE_TRANSLATION.md) · [中文](../zh/LIVE_TRANSLATION.md)
