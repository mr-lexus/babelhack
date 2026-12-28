# Babel Hack · 動画や通話の音声を字幕に翻訳

[Русский](../ru/README.md) · [English](../en/README.md) · [Українська](../uk/README.md) · [Deutsch](../de/README.md) · [Français](../fr/README.md) · [Español](../es/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [Nederlands](../nl/README.md) · [Polski](../pl/README.md) · [Română](../ro/README.md) · **日本語** · [한국어](../ko/README.md) · [中文](../zh/README.md)

Babel Hack はパソコンの出力音声から話し声を認識し、翻訳を他のアプリの上に独立したウィンドウで表示します。

**[ダウンロード](https://github.com/mr-lexus/babelhack/releases/latest)** · [音声デモ](https://mr-lexus.github.io/babelhack/ja.html) · [インストール · Windows, macOS, Linux](PLATFORMS.md) · [セキュリティ](SECURITY.md)

設定で 14 言語から選べます。認識できる言語は Deepgram のモデルによって異なります。アプリの画面は現在ロシア語です。 リアルタイム翻訳にはご自身の Deepgram と OpenAI の API キーが必要です。利用料は各サービスから個別に請求されます。ChatGPT の有料プランに API 利用料は含まれません。

## はじめに

1. お使いの環境に合うバージョンをインストールします。「Демо」で API キーなしで動作を確認できます。最後の文が表示された後も、**Завершить** を押してデモを終了してください。
2. 「Настройки」で Deepgram と OpenAI のキーを登録し、言語と再生デバイスを選択します。
3. **Сохранить настройки** を押して保存します。言語、モデル、デバイス、履歴の保存設定は次のセッションから反映されます。
4. **Живой перевод** に戻り、動画を再生して **Начать перевод** を押します。
5. **Пауза** で音声の取得を一時停止します。受信済みの文はその後も表示されることがあります。終了するには **Завершить** を押します。

![動画や通話の音声を字幕に翻訳](../images/babelhack-demo.png)

## 字幕の使い方

- **Окно субтитров** ボタンで字幕の表示と非表示を切り替えます。Windows と X11 では Ctrl+Alt+T、macOS では ⌘⌥T も使えます。Wayland ではボタンを使います。
- 上部のバーをドラッグすると移動でき、右下の角をドラッグするとサイズを変えられます。設定の **Вернуть окно в центр** でウィンドウを初期サイズに戻し、中央に移動できます。Wayland ではコンポジターが位置を決めます。
- **Настройки** で字幕のフォントを調整し、用語集に単語を追加したり、モデルを変更したりできます。初期設定は Deepgram `nova-3` と OpenAI `gpt-4.1-mini` です。
- 原文と訳文の両方を検索できます。会話は TXT、Markdown、JSON 形式で書き出せます。
- 文字が出ない場合は音量メーターとプレーヤーの音量を確認します。設定で音声の言語と API キーを確認してください。**Диагностика подключения** では遅延、処理待ちの文の数、失われた音声パケット数を確認できます。

**どの音声を取得しますか？** 通知音を含む、選択した出力先のすべての音声です。アプリ単位では選べません。マイクは使いません。

**字幕が途中で変わるのはなぜですか？** 発話が続くと認識結果が修正されます。遅延は文の長さと通信状況によって変わります。誤訳が生じることもあります。

**オフラインでも使えますか？** リアルタイム翻訳には Deepgram と OpenAI への接続が必要です。デモと保存済みの履歴はオフラインで利用できます。

**データはどこに保存されますか？** 音声は保存されません。履歴は暗号化されずにパソコンに保存されます。履歴の保存は無効にできます。キーは Credential Manager、Keychain、Secret Service のいずれかに保存されます。

[システムトレイ](TRAY.md) · [フォーラム · Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [不具合を報告](CONTRIBUTING.md)

## 開発

- [開発への参加](CONTRIBUTING.md) · [アーキテクチャ](ARCHITECTURE.md) · [ストリーミング翻訳](LIVE_TRANSLATION.md)
- [公式サイトの開発](WEBSITE.md) · [リリース手順](RELEASING.md) · [GitHub Actions](https://github.com/mr-lexus/babelhack/actions/workflows/desktop.yml)

## プロジェクトの歩み

- [変更履歴](CHANGELOG.md) · [0.8.0](releases/0.8.0.md) · [0.7.0](releases/0.7.0.md)
- [テストと監査](AUDIT.md) · [他製品との比較](COMPETITORS.md) · [同期処理の記録](legacy/README.md)

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE) · [Babel Hack](../../README.md)
