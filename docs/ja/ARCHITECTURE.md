# Babel Hack のアーキテクチャ

[← ドキュメント](README.md)

Tauri 2 上の Rust コードが一度に 1 つのセッションを管理します。メインウィンドウと字幕ウィンドウは、型付きメッセージでセッションの状態を受け取ります。どちらも React 18、TypeScript、Vite を使用します。

各セッションは 2 つのプロファイルを使用します。Deepgram と Vosk は逐次テキストを返します。Whisper と Audio Transcriptions は音声を区切って処理します。選択したローカルエンジンは音声の取り込み前に起動します。

```text
WASAPI / CoreAudio Process Tap / PulseAudio monitor
  → PCM (mono, 16 kHz, 50 × 40 ms) → Deepgram | Vosk | Whisper | Audio Transcriptions
  → TranscriptReconciler → FIFO (32) + watch (1)
  → Chat Completions (SSE | JSON) → Runtime
  → session-state / history-changed → React
```

| ソースコード | 確認のポイント |
| --- | --- |
| [audio.rs](../../src-tauri/src/audio.rs) · [macos_tap.rs](../../src-tauri/src/macos_tap.rs) · [platform.rs](../../src-tauri/src/platform.rs) | 選択した出力の ID を使って音声を取得します。Linux ではその出力の PulseAudio または PipeWire モニターを使用します。macOS ではマイク付きヘッドセットでも CoreAudio が再生音だけを取得します。出力が見つからない場合はエラーを表示します。 |
| [recognition.rs](../../src-tauri/src/recognition.rs) · [dg.rs](../../src-tauri/src/dg.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) | Deepgram への接続は 15 秒、送信は 2 秒でタイムアウトします。送信が 3 秒間ないと `KeepAlive` を送ります。一時的な障害では 2～16 秒待機し、8 回連続で失敗すると認識を終了します。途切れた音声は復元できません。 |
| [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) | 同時に処理するリクエストは 1 件です。確定した発話は最大 32 件まで順番に待機し、暫定訳は最新の候補だけを保持します。キューが満杯になると認識を止め、原文に印を付けます。10,000 件に達したら新しいセッションを開始します。 |
| [runtime.rs](../../src-tauri/src/runtime.rs) · [session-store.ts](../../src/session-store.ts) · [Overlay.tsx](../../src/Overlay.tsx) | 各ウィンドウは状態の取得前にイベントを購読し、古いバージョンを破棄します。メイン画面は 600 ミリ秒ごと、字幕は 2 秒ごとに状態を確認して更新の取りこぼしを補います。固定 ID と参照の再利用により、React は変更のない行の再描画を省きます。 |

## セッションの管理と保存

`AppState` は実行中の `Session` と共有の `Runtime` を保持します。一時停止するとデバイスを解放しますが、処理待ちの翻訳は完了できます。再開時には同じ出力を開きます。終了時はデバイスを解放し、`CloseStream` (Deepgram) を送信します。認識と翻訳の終了を合わせて 8 秒間待ち、残ったタスクをキャンセルして未完了の項目に印を付けます。

設定と履歴は一時ファイルに書き込み、同期してから名前を変更します。`config.json` がなければ既定値を使用します。読み取りエラーが発生すると、セッションの開始とプロファイルの上書きを防ぎます。旧形式のキーはそれぞれ OS の資格情報ストアに移行できるまで保持します。`sessions/<id>.json` は暗号化されません。デモと保存を無効にしたセッションはメモリ内にのみ残ります。音声はディスクに保存しません。

[providers.rs](../../src-tauri/src/providers.rs) · [engines.rs](../../src-tauri/src/engines.rs) · [model_files.rs](../../src-tauri/src/model_files.rs) · [Connection.tsx](../../src/Connection.tsx) · [ModelPicker.tsx](../../src/ModelPicker.tsx)

[lib.rs](../../src-tauri/src/lib.rs) · [history.rs](../../src-tauri/src/history.rs) · [config.rs](../../src-tauri/src/config.rs) · [secure.rs](../../src-tauri/src/secure.rs) · [metrics.rs](../../src-tauri/src/metrics.rs)

[api.ts](../../src/api.ts) · [App.tsx](../../src/App.tsx) · [Settings.tsx](../../src/Settings.tsx) · [hooks.ts](../../src/hooks.ts) · [Transcript.tsx](../../src/Transcript.tsx) · [export.ts](../../src/export.ts)

[ライブ字幕が確定するまで](LIVE_TRANSLATION.md) · [システムトレイ](TRAY.md)

---

[Русский](../ru/ARCHITECTURE.md) · [English](../en/ARCHITECTURE.md) · [Українська](../uk/ARCHITECTURE.md) · [Deutsch](../de/ARCHITECTURE.md) · [Français](../fr/ARCHITECTURE.md) · [Español](../es/ARCHITECTURE.md) · [Português](../pt/ARCHITECTURE.md) · [Italiano](../it/ARCHITECTURE.md) · [Nederlands](../nl/ARCHITECTURE.md) · [Polski](../pl/ARCHITECTURE.md) · [Română](../ro/ARCHITECTURE.md) · **日本語** · [한국어](../ko/ARCHITECTURE.md) · [中文](../zh/ARCHITECTURE.md)
