# Babel Hack が原文と訳文を並べて表示する理由

[← ドキュメント](README.md)

2026 年 10 月 3 日にバージョン 0.2 の設計のため、各社の公開資料を調査しました。料金の比較や精度と遅延の独自測定は行っていません。

| 製品 | 資料に記載された機能 | Babel Hack での設計 |
| --- | --- | --- |
| [Maestra](https://live.maestra.ai/transcribe/) | リアルタイム字幕、翻訳、用語集、要約 | 同じ画面に原文と訳文を表示し、デモを用意 |
| [Wordly](https://www.wordly.ai/translation-software) | 字幕、オーバーレイ、[用語集](https://help.wordly.ai/creating-glossaries)、文字起こし | 字幕の調整と結果の保存に対応 |
| [Notta](https://support.notta.ai/hc/en-us/articles/45649026891419-What-is-included-in-each-Notta-plan) | 二言語での文字起こし、検索、メモ、エクスポート | 過去の会話の検索と TXT、Markdown、JSON での出力に対応 |

## デスクトップアプリの範囲

利用者は自分の API キーを使います。履歴は端末に保存されます。Babel Hack 専用のアカウントは不要です。

認識途中のテキストをすぐに表示し、確定した文を順番に翻訳することで、ちらつきや訳抜けを防ぎ、費用を抑える設計にしました。後に[暫定訳](LIVE_TRANSLATION.md)も追加しました。

用語集は OpenAI に訳語の希望を伝えます。Deepgram の学習には使われず、特定の訳語が必ず採用される保証もありません。

当時のリリースでは、クラウド共有、要約、カレンダーボット、吹き替え、話者識別、マイク入力、オフラインモデルは対象外でした。

---

[Русский](../ru/COMPETITORS.md) · [English](../en/COMPETITORS.md) · [Українська](../uk/COMPETITORS.md) · [Deutsch](../de/COMPETITORS.md) · [Français](../fr/COMPETITORS.md) · [Español](../es/COMPETITORS.md) · [Português](../pt/COMPETITORS.md) · [Italiano](../it/COMPETITORS.md) · [Nederlands](../nl/COMPETITORS.md) · [Polski](../pl/COMPETITORS.md) · [Română](../ro/COMPETITORS.md) · **日本語** · [한국어](../ko/COMPETITORS.md) · [中文](../zh/COMPETITORS.md)
