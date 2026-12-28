# Interview Translator の開発記録

[← ドキュメント](../README.md)

旧 Windows 試作版についての記録です。現在の実装は [Babel Hack のアーキテクチャ](../ARCHITECTURE.md)を参照してください。

## 字幕が消える原因

WASAPI で取得した 16 kHz のモノラル音声を Deepgram に送り、スケジューラーが最新の認識結果を優先して処理していました。OpenAI の訳文は断片ごとに Rust と Tauri を経て React のオーバーレイに届きました。

新しい版が届くと `Done` の受信前に暫定訳が消えることがありました。イベントを取りこぼすと古い表示が残り、再接続時には音声バッファが消去されました。各行は 300 文字で切り詰められました。

## 計画した 7 項目と報告された結果

1. `Delta` の各バッチに `seq` で番号を付け、`Done` の受信時に件数を照合する。欠落を警告で検出できました。
2. OpenAI のストリーム開始まで 30 秒、断片間の待機に 10 秒の上限を設ける。
3. `current` の暫定テキストが同じ場合は省略し、確定時の修正は残す。
4. 前の版を 200 ミリ秒かけてフェードアウトする。
5. 50 文字または改行までトークンをまとめ、完了時かタイムアウト時に残りを送る。
6. 停止を通知する。計画では 5 秒待つ予定でしたが、試作版は 100 ミリ秒でタスクをキャンセルしました。
7. 5 秒ごとに `get_overlay_state` を呼ぶ。仮実装は `None` を返すため、テキストは復元できませんでした。

報告時点ではタスク間の停止処理の調整、状態の復元、負荷テストが未完了でした。現在の Babel Hack は [`get_session_state`](../../../src/session-store.ts) でバージョン付きの状態スナップショットを取得します。

## コードを含むロシア語の原文

[分析](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/ANALYSIS.md) · [実装計画](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_PLAN.md) · [実施報告](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_COMPLETED.md)

---

[Русский](../../ru/legacy/README.md) · [English](../../en/legacy/README.md) · [Українська](../../uk/legacy/README.md) · [Deutsch](../../de/legacy/README.md) · [Français](../../fr/legacy/README.md) · [Español](../../es/legacy/README.md) · [Português](../../pt/legacy/README.md) · [Italiano](../../it/legacy/README.md) · [Nederlands](../../nl/legacy/README.md) · [Polski](../../pl/legacy/README.md) · [Română](../../ro/legacy/README.md) · **日本語** · [한국어](../../ko/legacy/README.md) · [中文](../../zh/legacy/README.md)
