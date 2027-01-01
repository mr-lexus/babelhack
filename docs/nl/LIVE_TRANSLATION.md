# Hoe liveondertitels ontstaan

[← Documentatie](README.md)

De verwerking begint na ongeveer 480 ms stilte of 10 s onafgebroken spraak. SSE levert de tekst in delen en JSON in één antwoord. Duurt de verwerking van de test van twee seconden langer dan twee seconden, probeer dan een kleiner model.

**Deepgram** · `is_final` bevestigt een spraakfragment. `speech_final` en `UtteranceEnd` sluiten op zichzelf geen zin af. Een nieuwe zelfstandige zin of 650 ms zonder tekst bevestigt een vermoedelijk zinseinde. Anders is de wachttijd 1.800 ms. Een openstaand tussenresultaat blokkeert de timer. Afkortingen en lange pauzes kunnen de heuristiek misleiden.

Vanaf 72 woorden of 600 tekens eindigt de passage bij de grens van een bevestigd pakket. Bij een verbroken verbinding gaat het bevestigde deel naar de vertaler en krijgt het onzekere vervolg een aparte waarschuwing.

**SSE** · Concepten starten bij 3 woorden of 16 tekens, met minimaal 750 ms ertussen. De vertaaldienst ontvangt de passage, de vorige context, de woordenlijst en het bijbehorende concept. Een correctie annuleert een achterhaalde aanvraag. Een overeenkomend concept kan als definitieve vertaling dienen. Hele woorden verschijnen ongeveer elke 80 ms, behalve de laatste twee woorden of vier CJK-tekens. Een herschreven begin verschijnt pas als het antwoord compleet is.

Een concept krijgt 5 s en een definitieve vertaling 10 s per poging. Bij een time-out, netwerkfout of HTTP 5xx volgt voor de definitieve vertaling één nieuwe poging na 250 ms. Lege antwoorden en streams zonder `finish_reason: "stop"` gelden als fouten. De gemarkeerde brontekst blijft op zijn plaats. De volgende geslaagde vertaling verwijdert de waarschuwing.

[stream.rs](../../src-tauri/src/recognition/stream.rs) · [segments.rs](../../src-tauri/src/recognition/segments.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) · [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) · [runtime.rs](../../src-tauri/src/runtime.rs)

## Controle

`npm run test:rust` controleert de logica offline en `npm test` controleert de weergave en het scrollen. De optionele Windows-test gebruikt opgeslagen sleutels om synthetische spraak naar Deepgram en tekst naar OpenAI te sturen. **Beide diensten kunnen kosten in rekening brengen.** Controleer `artifacts/coherent-audio-replay.json` op ontbrekende of dubbele woorden.

```powershell
powershell -NoProfile -File scripts/generate-smoke-audio.ps1 -Coherent
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib live_coherent_audio_pipeline -- --ignored --nocapture
```

In een eerdere teksttest met `live_coherent_sentence_replay` leverden vijf fragmenten na 1.110 ms een concept op en na 11.934 ms één volledige zin. Een aparte audiotest zette vier bevestigde pakketten in 18,56 s om in twee zinnen, inclusief afspeeltijd. De werkelijke vertraging varieert.

## Verder lezen

[Deepgram](https://developers.deepgram.com/docs/understand-endpointing-interim-results) · [Google Translate](https://research.google/blog/stabilizing-live-speech-translation-in-google-translate/) · [Amazon Transcribe](https://docs.aws.amazon.com/transcribe/latest/dg/streaming-partial-results.html) · [Azure Speech](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/captioning-concepts)

---

[Русский](../ru/LIVE_TRANSLATION.md) · [English](../en/LIVE_TRANSLATION.md) · [Українська](../uk/LIVE_TRANSLATION.md) · [Deutsch](../de/LIVE_TRANSLATION.md) · [Français](../fr/LIVE_TRANSLATION.md) · [Español](../es/LIVE_TRANSLATION.md) · [Português](../pt/LIVE_TRANSLATION.md) · [Italiano](../it/LIVE_TRANSLATION.md) · **Nederlands** · [Polski](../pl/LIVE_TRANSLATION.md) · [Română](../ro/LIVE_TRANSLATION.md) · [日本語](../ja/LIVE_TRANSLATION.md) · [한국어](../ko/LIVE_TRANSLATION.md) · [中文](../zh/LIVE_TRANSLATION.md)
