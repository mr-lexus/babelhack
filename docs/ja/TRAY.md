# システムトレイ

[← ドキュメント](README.md)

ウィンドウを隠してもセッションと字幕は継続し、未保存の設定も保持されます。Windows ではアイコンを左クリックするとウィンドウに戻り、右クリックするとメニューが開きます。macOS と Linux ではアイコンをクリックして **Показать окно**（ウィンドウを表示）を選びます。メニューから翻訳、字幕、設定を操作できます。音声の取得はユーザーの指示でのみ始まります。

`close_to_tray` の既定値は Windows と macOS でオン、Linux でオフです。Linux では AppIndicator 拡張機能が必要な場合があります。`minimize_to_tray` は独立した設定で、既定ではオフです。トレイの作成に失敗した場合、閉じる操作と最小化は通常どおり動作します。macOS では Dock アイコンも隠れます。

デモの後は **Завершить сессию**（セッションを終了）を選びます。**Выйти из приложения**（アプリを終了）と OS の終了コマンドは、音声の取得を止め、処理の完了を待ち、設定が有効なら履歴を保存します。終了を繰り返し要求しても処理は一度だけ実行されます。

## 検証

Windows では専用のデモ用プロファイルだけで検証します。`NATIVE_TEST_PROFILE=1` を設定し、`NATIVE_TEST_PID` にテスト用プロセス ID を指定します。PowerShell 7（`NATIVE_PWSH`）とポート `9224` の WebView2 CDP を使います。`node scripts/smoke-tray.mjs` で非表示、復元、一時停止、設定、終了を確認します。macOS と Linux は各 OS 上で検証してください。

[smoke-tray.mjs](../../scripts/smoke-tray.mjs) · [native-tray-menu.ps1](../../scripts/native-tray-menu.ps1)

[tray.rs](../../src-tauri/src/tray.rs) · [lib.rs](../../src-tauri/src/lib.rs) · [Tauri](https://v2.tauri.app/learn/system-tray/)

---

[Русский](../ru/TRAY.md) · [English](../en/TRAY.md) · [Українська](../uk/TRAY.md) · [Deutsch](../de/TRAY.md) · [Français](../fr/TRAY.md) · [Español](../es/TRAY.md) · [Português](../pt/TRAY.md) · [Italiano](../it/TRAY.md) · [Nederlands](../nl/TRAY.md) · [Polski](../pl/TRAY.md) · [Română](../ro/TRAY.md) · **日本語** · [한국어](../ko/TRAY.md) · [中文](../zh/TRAY.md)
