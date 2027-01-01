# ライブ字幕が確定するまで

[← ドキュメント](README.md)

約 480 ミリ秒の無音が続くか、連続した発話が 10 秒に達すると処理を開始します。SSE では訳文を順次返し、JSON ではまとめて返します。2 秒間のテスト音声の処理に 2 秒以上かかる場合は、小さいモデルを試してください。

**Deepgram** · `is_final` は音声の一部分が確定したことを示します。`speech_final` や `UtteranceEnd` だけでは文を区切りません。文末の候補があるときは、次の独立した文が始まるか、新しいテキストが 650 ミリ秒届かない時点で確定します。それ以外は 1,800 ミリ秒待ちます。未確定の続きがある間はタイマーで区切りません。略語や長い間があると誤判定する場合があります。

72 語または 600 文字に達すると、確定済みのパケットの境界で区切ります。接続が切れると確定済みの部分を翻訳に回し、未確定の末尾には別途警告を付けます。

**SSE** · 3 語または 16 文字から暫定訳を要求します。間隔は最低 750 ミリ秒です。選択した翻訳サービス には対象の発話、直前の文脈、用語集、該当する暫定訳を送ります。訂正が入ると古い要求を取り消し、内容が一致すれば暫定訳を確定訳として再利用できます。約 80 ミリ秒ごとに単語単位で表示し、末尾の 2 語または CJK の 4 文字は保留します。書き直された冒頭は応答完了後に表示します。

暫定訳は 5 秒、確定訳は 1 回につき 10 秒が上限です。タイムアウト、ネットワーク障害、HTTP 5xx の場合は 250 ミリ秒後に確定訳を 1 回だけ再試行します。空の応答や `finish_reason: "stop"` のないストリームは失敗扱いです。原文は元の位置に印付きで残り、次に翻訳が成功すると警告が消えます。

[stream.rs](../../src-tauri/src/recognition/stream.rs) · [segments.rs](../../src-tauri/src/recognition/segments.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) · [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) · [runtime.rs](../../src-tauri/src/runtime.rs)

## 検証

`npm run test:rust` でオフラインの処理を、`npm test` で字幕の表示とスクロールを確認します。以下の Windows 用任意テストは保存済みキーを使い、合成音声を Deepgram に、テキストを OpenAI に送ります。**どちらのサービスでも料金が発生する場合があります。** `artifacts/coherent-audio-replay.json` で単語の抜けや重複を確認してください。

```powershell
powershell -NoProfile -File scripts/generate-smoke-audio.ps1 -Coherent
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib live_coherent_audio_pipeline -- --ignored --nocapture
```

以前のテキストテスト `live_coherent_sentence_replay` では、5 つの断片から 1,110 ミリ秒後に暫定訳が表示され、11,934 ミリ秒後に 1 文が完成しました。別の音声テストでは、4 個の確定済みパケットから再生時間を含めて 18.56 秒で 2 文が完成しました。実際の遅延は条件によって異なります。

## 参考資料

[Deepgram](https://developers.deepgram.com/docs/understand-endpointing-interim-results) · [Google Translate](https://research.google/blog/stabilizing-live-speech-translation-in-google-translate/) · [Amazon Transcribe](https://docs.aws.amazon.com/transcribe/latest/dg/streaming-partial-results.html) · [Azure Speech](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/captioning-concepts)

---

[Русский](../ru/LIVE_TRANSLATION.md) · [English](../en/LIVE_TRANSLATION.md) · [Українська](../uk/LIVE_TRANSLATION.md) · [Deutsch](../de/LIVE_TRANSLATION.md) · [Français](../fr/LIVE_TRANSLATION.md) · [Español](../es/LIVE_TRANSLATION.md) · [Português](../pt/LIVE_TRANSLATION.md) · [Italiano](../it/LIVE_TRANSLATION.md) · [Nederlands](../nl/LIVE_TRANSLATION.md) · [Polski](../pl/LIVE_TRANSLATION.md) · [Română](../ro/LIVE_TRANSLATION.md) · **日本語** · [한국어](../ko/LIVE_TRANSLATION.md) · [中文](../zh/LIVE_TRANSLATION.md)
