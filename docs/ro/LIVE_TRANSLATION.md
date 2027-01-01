# Cum se formează subtitrările în direct

[← Documentație](README.md)

Procesarea începe după circa 480 ms de liniște sau 10 s de vorbire continuă. SSE trimite textul în părți, iar JSON oferă un răspuns complet. Dacă procesarea testului de două secunde durează mai mult de două secunde, încearcă un model mai mic.

**Deepgram** · `is_final` confirmă un fragment de vorbire. Semnalele `speech_final` și `UtteranceEnd` singure nu încheie propoziția. O nouă propoziție independentă sau 650 ms fără text confirmă un sfârșit probabil. În celelalte cazuri se așteaptă 1.800 ms. Un rezultat provizoriu încă deschis blochează temporizatorul. Abrevierile și pauzele lungi pot induce erori.

La 72 de cuvinte sau 600 de caractere, pasajul se încheie la limita unui pachet confirmat. La deconectare, partea confirmată merge la traducere, iar continuarea incertă primește un avertisment separat.

**SSE** · Versiunile provizorii pornesc de la 3 cuvinte sau 16 caractere, la intervale de minimum 750 ms. Traducătorul primește pasajul, contextul anterior, glosarul și versiunea provizorie relevantă. O corecție anulează cererea depășită. O versiune provizorie corespunzătoare poate deveni definitivă. Cuvintele întregi apar la aproximativ 80 ms, cu excepția ultimelor două cuvinte sau patru caractere CJK. Un început reformulat apare la finalizarea răspunsului.

Versiunea provizorie are 5 s, iar traducerea finală 10 s pe încercare. La expirarea timpului, eroare de rețea sau HTTP 5xx, cererea finală se repetă o singură dată după 250 ms. Un răspuns gol sau un flux fără `finish_reason: "stop"` indică o eroare. Originalul rămâne marcat la locul său. Următoarea traducere reușită elimină avertismentul.

[stream.rs](../../src-tauri/src/recognition/stream.rs) · [segments.rs](../../src-tauri/src/recognition/segments.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) · [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) · [runtime.rs](../../src-tauri/src/runtime.rs)

## Verificare

`npm run test:rust` verifică logica offline, iar `npm test` verifică afișarea și derularea. Testul opțional Windows folosește cheile salvate pentru a trimite vorbire sintetică la Deepgram și text la OpenAI. **Ambele servicii pot percepe taxe.** Verificați în `artifacts/coherent-audio-replay.json` dacă lipsesc sau se repetă cuvinte.

```powershell
powershell -NoProfile -File scripts/generate-smoke-audio.ps1 -Coherent
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib live_coherent_audio_pipeline -- --ignored --nocapture
```

Într-un test anterior cu text, `live_coherent_sentence_replay` a produs din cinci fragmente o versiune provizorie după 1.110 ms și o propoziție completă după 11.934 ms. Un test audio separat a transformat patru pachete confirmate în două propoziții în 18,56 s, inclusiv redarea. Latența reală variază.

## Lecturi suplimentare

[Deepgram](https://developers.deepgram.com/docs/understand-endpointing-interim-results) · [Google Translate](https://research.google/blog/stabilizing-live-speech-translation-in-google-translate/) · [Amazon Transcribe](https://docs.aws.amazon.com/transcribe/latest/dg/streaming-partial-results.html) · [Azure Speech](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/captioning-concepts)

---

[Русский](../ru/LIVE_TRANSLATION.md) · [English](../en/LIVE_TRANSLATION.md) · [Українська](../uk/LIVE_TRANSLATION.md) · [Deutsch](../de/LIVE_TRANSLATION.md) · [Français](../fr/LIVE_TRANSLATION.md) · [Español](../es/LIVE_TRANSLATION.md) · [Português](../pt/LIVE_TRANSLATION.md) · [Italiano](../it/LIVE_TRANSLATION.md) · [Nederlands](../nl/LIVE_TRANSLATION.md) · [Polski](../pl/LIVE_TRANSLATION.md) · **Română** · [日本語](../ja/LIVE_TRANSLATION.md) · [한국어](../ko/LIVE_TRANSLATION.md) · [中文](../zh/LIVE_TRANSLATION.md)
