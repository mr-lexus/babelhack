# Come si formano i sottotitoli in diretta

[← Documentazione](README.md)

L’elaborazione inizia dopo circa 480 ms di silenzio o 10 s di parlato continuo. SSE invia il testo in più parti e JSON restituisce una risposta completa. Se la prova di due secondi dura più di due secondi, scegli un modello più piccolo.

**Deepgram** · `is_final` conferma un frammento di parlato. `speech_final` e `UtteranceEnd` da soli non chiudono una frase. Una nuova frase indipendente o 650 ms senza testo confermano una probabile fine. Negli altri casi si attendono 1.800 ms. Un risultato provvisorio in sospeso blocca il timer. Abbreviazioni e pause lunghe possono ingannare questa euristica.

Raggiunte 72 parole o 600 caratteri, il passaggio termina alla fine di un pacchetto confermato. Se cade la connessione, la parte confermata viene tradotta e il resto provvisorio riceve un avviso separato.

**SSE** · Le bozze partono da 3 parole o 16 caratteri a intervalli di almeno 750 ms. Il traduttore riceve il passaggio, il contesto precedente, il glossario e l’eventuale bozza pertinente. Una correzione annulla la richiesta obsoleta. Una bozza corrispondente può diventare definitiva. Le parole intere appaiono ogni 80 ms circa, tranne le ultime due parole o quattro caratteri CJK. Un inizio riscritto appare solo a risposta completa.

Una bozza ha 5 s, la traduzione definitiva 10 s per tentativo. In caso di timeout, errore di rete o HTTP 5xx, si riprova la traduzione definitiva una volta dopo 250 ms. Risposte vuote e flussi senza `finish_reason: "stop"` indicano un errore. L’originale resta contrassegnato al suo posto. La successiva traduzione riuscita rimuove l’avviso.

[stream.rs](../../src-tauri/src/recognition/stream.rs) · [segments.rs](../../src-tauri/src/recognition/segments.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) · [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) · [runtime.rs](../../src-tauri/src/runtime.rs)

## Verifica

`npm run test:rust` verifica la logica offline e `npm test` controlla visualizzazione e scorrimento. Il test facoltativo per Windows usa le chiavi salvate per inviare voce sintetica a Deepgram e testo a OpenAI. **Entrambi i servizi possono addebitare costi.** Controllare se in `artifacts/coherent-audio-replay.json` mancano parole o ci sono ripetizioni.

```powershell
powershell -NoProfile -File scripts/generate-smoke-audio.ps1 -Coherent
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib live_coherent_audio_pipeline -- --ignored --nocapture
```

In una precedente prova su testo con `live_coherent_sentence_replay`, cinque frammenti hanno prodotto una bozza dopo 1.110 ms e una frase completa dopo 11.934 ms. Una prova audio separata ha trasformato quattro pacchetti confermati in due frasi in 18,56 s, riproduzione inclusa. La latenza effettiva varia.

## Approfondimenti

[Deepgram](https://developers.deepgram.com/docs/understand-endpointing-interim-results) · [Google Translate](https://research.google/blog/stabilizing-live-speech-translation-in-google-translate/) · [Amazon Transcribe](https://docs.aws.amazon.com/transcribe/latest/dg/streaming-partial-results.html) · [Azure Speech](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/captioning-concepts)

---

[Русский](../ru/LIVE_TRANSLATION.md) · [English](../en/LIVE_TRANSLATION.md) · [Українська](../uk/LIVE_TRANSLATION.md) · [Deutsch](../de/LIVE_TRANSLATION.md) · [Français](../fr/LIVE_TRANSLATION.md) · [Español](../es/LIVE_TRANSLATION.md) · [Português](../pt/LIVE_TRANSLATION.md) · **Italiano** · [Nederlands](../nl/LIVE_TRANSLATION.md) · [Polski](../pl/LIVE_TRANSLATION.md) · [Română](../ro/LIVE_TRANSLATION.md) · [日本語](../ja/LIVE_TRANSLATION.md) · [한국어](../ko/LIVE_TRANSLATION.md) · [中文](../zh/LIVE_TRANSLATION.md)
