# Як формуються субтитри

[← Документація](README.md)

Обробка фрагмента починається після паузи близько 480 мс або через 10 с безперервної мови. У режимі SSE переклад надходить частинами, у режимі JSON — одразу весь. Якщо обробка двосекундного тесту триває довше двох секунд, виберіть меншу модель.

**Deepgram** · `is_final` підтверджує фрагмент мовлення. Самих `speech_final` і `UtteranceEnd` замало для завершення речення. Імовірну межу підтверджує нова самостійна фраза або 650 мс без тексту. В інших випадках очікування триває 1800 мс. Поки розпізнавач уточнює продовження, таймер не спрацьовує. Скорочення й довгі паузи можуть спричинити помилки.

Коли фраза сягає 72 слів або 600 символів, вона завершується на межі підтвердженого пакета. Після розриву зв’язку підтверджена частина надходить на переклад, а непевне продовження отримує окрему позначку.

**SSE** · Чернетка з’являється від 3 слів або 16 символів. Між запитами минає щонайменше 750 мс. Перекладач отримує фразу, попередній контекст, словник і відповідну чернетку. Виправлення скасовує застарілий запит. Якщо текст збігається, остаточний переклад може використати чернетку. Цілі слова з’являються приблизно кожні 80 мс, крім останніх двох слів або чотирьох символів CJK. Змінений початок видно лише після завершення відповіді.

Чернетка має 5 с, кожна спроба остаточного перекладу 10 с. У разі тайм-ауту, збою мережі або HTTP 5xx запит на остаточний переклад повторюється раз через 250 мс. Порожня відповідь і потік без `finish_reason: "stop"` вважаються помилками. Оригінал залишається на своєму місці з позначкою. Наступний успішний переклад знімає попередження.

[stream.rs](../../src-tauri/src/recognition/stream.rs) · [segments.rs](../../src-tauri/src/recognition/segments.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) · [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) · [runtime.rs](../../src-tauri/src/runtime.rs)

## Перевірка

`npm run test:rust` перевіряє логіку без мережі, `npm test` перевіряє відображення й прокручування субтитрів. Додатковий тест Windows надсилає синтезоване мовлення в Deepgram, а текст в OpenAI зі збереженими ключами. **Обидва сервіси можуть стягнути плату.** Перевірте `artifacts/coherent-audio-replay.json` на пропуски й повторення слів.

```powershell
powershell -NoProfile -File scripts/generate-smoke-audio.ps1 -Coherent
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib live_coherent_audio_pipeline -- --ignored --nocapture
```

У першому текстовому тесті `live_coherent_sentence_replay` п’ять фрагментів дали одну фразу. Чернетка з’явилася через 1110 мс, готове речення через 11 934 мс. В окремому аудіотесті чотири підтверджені пакети дали два речення за 18,56 с разом із відтворенням. Фактична затримка може відрізнятися.

## Додаткові матеріали

[Deepgram](https://developers.deepgram.com/docs/understand-endpointing-interim-results) · [Google Translate](https://research.google/blog/stabilizing-live-speech-translation-in-google-translate/) · [Amazon Transcribe](https://docs.aws.amazon.com/transcribe/latest/dg/streaming-partial-results.html) · [Azure Speech](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/captioning-concepts)

---

[Русский](../ru/LIVE_TRANSLATION.md) · [English](../en/LIVE_TRANSLATION.md) · **Українська** · [Deutsch](../de/LIVE_TRANSLATION.md) · [Français](../fr/LIVE_TRANSLATION.md) · [Español](../es/LIVE_TRANSLATION.md) · [Português](../pt/LIVE_TRANSLATION.md) · [Italiano](../it/LIVE_TRANSLATION.md) · [Nederlands](../nl/LIVE_TRANSLATION.md) · [Polski](../pl/LIVE_TRANSLATION.md) · [Română](../ro/LIVE_TRANSLATION.md) · [日本語](../ja/LIVE_TRANSLATION.md) · [한국어](../ko/LIVE_TRANSLATION.md) · [中文](../zh/LIVE_TRANSLATION.md)
