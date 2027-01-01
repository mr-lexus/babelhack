# Formation des sous-titres en direct

[← Documentation](README.md)

Le traitement d’un segment commence après environ 480 ms de silence ou 10 s de parole continue. SSE fournit le texte progressivement, JSON en une seule réponse. Si le test de deux secondes prend plus de deux secondes, essayez un modèle plus petit.

**Deepgram** · `is_final` confirme un fragment de parole. `speech_final` et `UtteranceEnd` seuls ne terminent pas une phrase. Une nouvelle phrase indépendante ou 650 ms sans texte confirment une fin probable. Sinon, le délai est de 1 800 ms. Un résultat provisoire en cours bloque le minuteur. Les abréviations et les longues pauses peuvent tromper cette heuristique.

À partir de 72 mots ou 600 caractères, le passage se termine à la limite d’un paquet confirmé. En cas de coupure, la partie confirmée est traduite et la suite incertaine reçoit un avertissement distinct.

**SSE** · Les brouillons commencent à 3 mots ou 16 caractères, à au moins 750 ms d’intervalle. Le service de traduction reçoit le passage, le contexte précédent, le glossaire et le brouillon pertinent. Une correction annule une requête obsolète. Un brouillon identique peut servir de traduction définitive. Les mots entiers apparaissent toutes les 80 ms environ, sauf les deux derniers mots ou quatre caractères CJK. Un début réécrit attend la fin de la réponse.

Un brouillon dispose de 5 s. La traduction définitive dispose de 10 s par tentative, avec un seul nouvel essai après 250 ms en cas de dépassement, d’erreur réseau ou HTTP 5xx. Une réponse vide ou un flux sans `finish_reason: "stop"` constitue un échec. L’original reste à sa place avec une marque. La traduction réussie suivante lève l’avertissement.

[stream.rs](../../src-tauri/src/recognition/stream.rs) · [segments.rs](../../src-tauri/src/recognition/segments.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) · [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) · [runtime.rs](../../src-tauri/src/runtime.rs)

## Vérification

`npm run test:rust` vérifie la logique hors ligne et `npm test` contrôle l’affichage et le défilement. Le test Windows facultatif utilise les clés enregistrées pour envoyer de la voix synthétique à Deepgram et du texte à OpenAI. **Les deux services peuvent facturer ces appels.** Recherchez les omissions et répétitions de mots dans `artifacts/coherent-audio-replay.json`.

```powershell
powershell -NoProfile -File scripts/generate-smoke-audio.ps1 -Coherent
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib live_coherent_audio_pipeline -- --ignored --nocapture
```

Lors d’un précédent essai sur texte avec `live_coherent_sentence_replay`, cinq fragments ont donné un brouillon à 1 110 ms et une phrase complète à 11 934 ms. Un essai audio distinct a produit deux phrases à partir de quatre paquets confirmés en 18,56 s, lecture comprise. La latence réelle varie.

## Pour approfondir

[Deepgram](https://developers.deepgram.com/docs/understand-endpointing-interim-results) · [Google Translate](https://research.google/blog/stabilizing-live-speech-translation-in-google-translate/) · [Amazon Transcribe](https://docs.aws.amazon.com/transcribe/latest/dg/streaming-partial-results.html) · [Azure Speech](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/captioning-concepts)

---

[Русский](../ru/LIVE_TRANSLATION.md) · [English](../en/LIVE_TRANSLATION.md) · [Українська](../uk/LIVE_TRANSLATION.md) · [Deutsch](../de/LIVE_TRANSLATION.md) · **Français** · [Español](../es/LIVE_TRANSLATION.md) · [Português](../pt/LIVE_TRANSLATION.md) · [Italiano](../it/LIVE_TRANSLATION.md) · [Nederlands](../nl/LIVE_TRANSLATION.md) · [Polski](../pl/LIVE_TRANSLATION.md) · [Română](../ro/LIVE_TRANSLATION.md) · [日本語](../ja/LIVE_TRANSLATION.md) · [한국어](../ko/LIVE_TRANSLATION.md) · [中文](../zh/LIVE_TRANSLATION.md)
