# Babel Hack の監査記録

[← ドキュメント](README.md)

ここに記載した結果は、監査対象のビルドに限られます。最近のテスト結果は [GitHub Actions](https://github.com/mr-lexus/babelhack/actions)、現在の動作は[アーキテクチャ](ARCHITECTURE.md)を参照してください。

## 0.8.0 での修正

- プロファイルを読み込めない場合は、ウィンドウを移動しても書き込みません。ファイルが存在しない場合に限り、新しいプロファイルを作成します。
- 音声認識が回復不能なエラーで終了すると、音声デバイスを解放します。切断時に翻訳できなかった文は、それ以前の文の後に表示され、接続の警告も残ります。
- 最後のセッションを削除すると、両方のウィンドウから内容が消えます。保存済みのセッションも検索できます。新しい発話が届くと、フォルダー全体を読み直さずに該当セッションの概要だけを更新します。
- デモの終了をトレイと両方のウィンドウに表示します。Playwright はポート 1422、Vite と Tauri は 1430 を使います。

### Windows x64 · 2026 年 12 月 20 日

Web 版とデスクトップ版のデバッグ用ビルドに成功しました。Rust のテスト 41 件、Playwright のテスト 32 件（Chromium、WebKit、axe）、Clippy、rustfmt、Prettier がすべて合格しました。別のプロファイルで両ウィンドウ、デモ操作、検索、削除のキャンセル、終了を手動で確認しました。

統合テスト 7 件は省略しました。WebView2 CDP とトレイの全シナリオ、アプリ上での最後の項目の実削除、インストーラー、macOS、Linux は未確認でした。

## 依存関係の検査

0.7.0 とその後の再検査で `npm audit` の指摘はありませんでした。OSV は毎回レジストリの 609 パッケージを検査しました。保守終了の通知は 6 件（`proc-macro-error`, `unic-*` (5)）から 10 件（`chrono`, `zbus_names`, `zvariant`, `zvariant_derive` を追加）に増えました。[RUSTSEC-2024-0429](https://rustsec.org/advisories/RUSTSEC-2024-0429.html) の修正を適用したローカル版 [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md) は[スクリプト](../../scripts/audit-rust-dependencies.py)の検査対象外です。

Windows で Cargo.lock を変更したら `cargo tree --locked --manifest-path src-tauri/Cargo.toml -p cpal --depth 1` を実行してください。`cpal 0.18.1` では `windows` と `windows-core` を両方とも 0.62.2 にすると動作しました。`windows-core` 0.61.2 との組み合わせでは E0277 と E0599 が発生しました。

## 0.2 の検査 · 2026 年 10 月 3 日

容量を制限した FIFO キューで、同じ発話の繰り返しも含めて確定文を保持しました。セッション終了時の待機時間は 8 秒でした。翻訳エラー時には原文を残し、各キーは個別に移行しました。rustls を 0.23.43 から 0.23.45 に更新して [RUSTSEC-2026-0285](https://rustsec.org/advisories/RUSTSEC-2026-0285.html) に対処しました。

Rust のテスト 29 件、個別の統合テスト 3 件、Playwright のテスト 7 件が合格しました。Windows x64 用の EXE と NSIS のビルドにも成功しました。短い合成音声で確認したのは API 接続のみです。報告書には [RUSTSEC-2024-0370](https://rustsec.org/advisories/RUSTSEC-2024-0370.html) と [RUSTSEC-2025-0100](https://rustsec.org/advisories/RUSTSEC-2025-0100.html) も記載されています。

[OpenAI](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-5.2) · [Deepgram](https://developers.deepgram.com/reference/speech-to-text/listen-streaming) · [CloseStream](https://developers.deepgram.com/docs/close-stream) · [KeepAlive](https://developers.deepgram.com/docs/audio-keep-alive)

[監査報告書の全文（ロシア語）](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/AUDIT.md)

---

[Русский](../ru/AUDIT.md) · [English](../en/AUDIT.md) · [Українська](../uk/AUDIT.md) · [Deutsch](../de/AUDIT.md) · [Français](../fr/AUDIT.md) · [Español](../es/AUDIT.md) · [Português](../pt/AUDIT.md) · [Italiano](../it/AUDIT.md) · [Nederlands](../nl/AUDIT.md) · [Polski](../pl/AUDIT.md) · [Română](../ro/AUDIT.md) · **日本語** · [한국어](../ko/AUDIT.md) · [中文](../zh/AUDIT.md)
