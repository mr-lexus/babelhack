# Jak powstają napisy na żywo

[← Dokumentacja](README.md)

Przetwarzanie rozpoczyna się po około 480 ms ciszy lub 10 s ciągłej mowy. SSE zwraca tekst częściami, a JSON w jednej odpowiedzi. Jeśli przetwarzanie dwusekundowej próbki trwa ponad dwie sekundy, wypróbuj mniejszy model.

**Deepgram** · `is_final` potwierdza fragment wypowiedzi. Same `speech_final` i `UtteranceEnd` nie zamykają zdania. Nowe niezależne zdanie lub 650 ms bez tekstu potwierdza prawdopodobny koniec. W innych przypadkach czas oczekiwania wynosi 1800 ms. Otwarty wynik pośredni blokuje licznik. Skróty i długie pauzy mogą zmylić tę heurystykę.

Po osiągnięciu 72 słów lub 600 znaków fragment kończy się na granicy potwierdzonego pakietu. Po rozłączeniu potwierdzona część trafia do tłumaczenia, a niepewna końcówka otrzymuje osobne ostrzeżenie.

**SSE** · Wersje robocze powstają od 3 słów lub 16 znaków, w odstępach co najmniej 750 ms. Tłumacz otrzymuje fragment, wcześniejszy kontekst, słownik i odpowiednią wersję roboczą. Korekta anuluje nieaktualne żądanie. Zgodna wersja robocza może zostać przyjęta jako ostateczna. Pełne słowa pojawiają się mniej więcej co 80 ms, z wyjątkiem dwóch ostatnich słów lub czterech znaków CJK. Zmieniony początek pojawia się po zakończeniu odpowiedzi.

Wersja robocza ma 5 s, a tłumaczenie końcowe 10 s na próbę. Po przekroczeniu czasu, błędzie sieci lub HTTP 5xx aplikacja ponawia końcowe żądanie raz po 250 ms. Pusta odpowiedź lub strumień bez `finish_reason: "stop"` oznaczają błąd. Oznaczony oryginał pozostaje na swoim miejscu. Kolejne udane tłumaczenie usuwa ostrzeżenie.

[stream.rs](../../src-tauri/src/recognition/stream.rs) · [segments.rs](../../src-tauri/src/recognition/segments.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) · [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) · [runtime.rs](../../src-tauri/src/runtime.rs)

## Weryfikacja

`npm run test:rust` sprawdza logikę offline, a `npm test` wyświetlanie i przewijanie napisów. Opcjonalny test Windows używa zapisanych kluczy i wysyła syntetyczną mowę do Deepgram oraz tekst do OpenAI. **Obie usługi mogą naliczyć opłaty.** Sprawdź `artifacts/coherent-audio-replay.json` pod kątem pominiętych lub powtórzonych słów.

```powershell
powershell -NoProfile -File scripts/generate-smoke-audio.ps1 -Coherent
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib live_coherent_audio_pipeline -- --ignored --nocapture
```

We wcześniejszym teście tekstowym `live_coherent_sentence_replay` z pięciu fragmentów powstała wersja robocza po 1110 ms i jedno pełne zdanie po 11 934 ms. W osobnym teście audio cztery potwierdzone pakiety dały dwa zdania w 18,56 s wraz z odtwarzaniem. Rzeczywiste opóźnienie może się różnić.

## Dodatkowe materiały

[Deepgram](https://developers.deepgram.com/docs/understand-endpointing-interim-results) · [Google Translate](https://research.google/blog/stabilizing-live-speech-translation-in-google-translate/) · [Amazon Transcribe](https://docs.aws.amazon.com/transcribe/latest/dg/streaming-partial-results.html) · [Azure Speech](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/captioning-concepts)

---

[Русский](../ru/LIVE_TRANSLATION.md) · [English](../en/LIVE_TRANSLATION.md) · [Українська](../uk/LIVE_TRANSLATION.md) · [Deutsch](../de/LIVE_TRANSLATION.md) · [Français](../fr/LIVE_TRANSLATION.md) · [Español](../es/LIVE_TRANSLATION.md) · [Português](../pt/LIVE_TRANSLATION.md) · [Italiano](../it/LIVE_TRANSLATION.md) · [Nederlands](../nl/LIVE_TRANSLATION.md) · **Polski** · [Română](../ro/LIVE_TRANSLATION.md) · [日本語](../ja/LIVE_TRANSLATION.md) · [한국어](../ko/LIVE_TRANSLATION.md) · [中文](../zh/LIVE_TRANSLATION.md)
