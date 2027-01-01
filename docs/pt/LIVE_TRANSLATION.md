# Como as legendas ao vivo são formadas

[← Documentação](README.md)

O processamento começa após cerca de 480 ms de silêncio ou 10 s de fala contínua. SSE envia texto em partes e JSON retorna uma resposta completa. Se o teste de dois segundos demorar mais de dois segundos, experimente um modelo menor.

**Deepgram** · `is_final` confirma um fragmento de fala. `speech_final` e `UtteranceEnd` sozinhos não encerram uma frase. Uma nova frase independente ou 650 ms sem texto confirmam um fim provável. Nos demais casos, a espera é de 1.800 ms. Um resultado provisório em aberto bloqueia o temporizador. Abreviações e pausas longas podem confundir essa heurística.

Ao atingir 72 palavras ou 600 caracteres, o trecho termina no limite de um pacote confirmado. Em caso de desconexão, a parte confirmada segue para tradução e o restante provisório recebe um aviso separado.

**SSE** · Os rascunhos começam com 3 palavras ou 16 caracteres, com intervalo mínimo de 750 ms. O tradutor recebe o trecho, o contexto anterior, o glossário e o rascunho pertinente. Uma correção cancela o pedido obsoleto. O rascunho pode servir como tradução final se o texto coincidir. Palavras inteiras aparecem a cada 80 ms aproximadamente, exceto as duas últimas palavras ou quatro caracteres CJK. Um início reescrito aparece ao término da resposta.

O limite é de 5 s para um rascunho e de 10 s por tentativa final. Em caso de tempo esgotado, falha de rede ou HTTP 5xx, a tradução final tem uma segunda tentativa após 250 ms. Respostas vazias ou fluxos sem `finish_reason: "stop"` indicam falha. O original fica marcado em sua posição. A próxima tradução bem-sucedida remove o aviso.

[stream.rs](../../src-tauri/src/recognition/stream.rs) · [segments.rs](../../src-tauri/src/recognition/segments.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) · [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) · [runtime.rs](../../src-tauri/src/runtime.rs)

## Verificação

`npm run test:rust` verifica a lógica offline e `npm test` verifica a exibição e a rolagem das legendas. O teste opcional do Windows usa as chaves salvas para enviar fala sintética ao Deepgram e texto à OpenAI. **Os dois serviços podem cobrar pelas chamadas.** Verifique se há palavras omitidas ou repetidas em `artifacts/coherent-audio-replay.json`.

```powershell
powershell -NoProfile -File scripts/generate-smoke-audio.ps1 -Coherent
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib live_coherent_audio_pipeline -- --ignored --nocapture
```

Em um teste anterior com texto, `live_coherent_sentence_replay` gerou um rascunho em 1.110 ms e uma frase completa em 11.934 ms a partir de cinco fragmentos. Outro teste com áudio converteu quatro pacotes confirmados em duas frases em 18,56 s, incluindo a reprodução. A latência real varia.

## Leitura complementar

[Deepgram](https://developers.deepgram.com/docs/understand-endpointing-interim-results) · [Google Translate](https://research.google/blog/stabilizing-live-speech-translation-in-google-translate/) · [Amazon Transcribe](https://docs.aws.amazon.com/transcribe/latest/dg/streaming-partial-results.html) · [Azure Speech](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/captioning-concepts)

---

[Русский](../ru/LIVE_TRANSLATION.md) · [English](../en/LIVE_TRANSLATION.md) · [Українська](../uk/LIVE_TRANSLATION.md) · [Deutsch](../de/LIVE_TRANSLATION.md) · [Français](../fr/LIVE_TRANSLATION.md) · [Español](../es/LIVE_TRANSLATION.md) · **Português** · [Italiano](../it/LIVE_TRANSLATION.md) · [Nederlands](../nl/LIVE_TRANSLATION.md) · [Polski](../pl/LIVE_TRANSLATION.md) · [Română](../ro/LIVE_TRANSLATION.md) · [日本語](../ja/LIVE_TRANSLATION.md) · [한국어](../ko/LIVE_TRANSLATION.md) · [中文](../zh/LIVE_TRANSLATION.md)
