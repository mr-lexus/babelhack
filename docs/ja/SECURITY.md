# セキュリティ · Babel Hack

[← ドキュメント](README.md)

**[脆弱性を非公開で報告する](https://github.com/mr-lexus/babelhack/security/advisories/new)**

バージョン、再現手順、想定される影響を記載してください。フォームが利用できない場合は、詳細を書かずに [Issues](https://github.com/mr-lexus/babelhack/issues/new/choose) で非公開の連絡手段を依頼してください。キー、プロファイル、会話は公開しないでください。修正は現行の 0.x 系列の新しいリリースに含まれます。

## どの音声を取得しますか？

通知音を含む、選択した出力先のすべての音声です。アプリ単位では選べません。マイクは使いません。

認識エンジンが音声を受け取ります。ローカル認識とクラウド翻訳を組み合わせると、翻訳サービスにテキスト、文脈、用語集が送られます。両方の送信先を確認してください。キーはプロファイル、アドレス、プロトコル、認証方式に紐づきます。ローカルサーバーも外部にデータを転送する場合があります。

## データはどこに保存されますか？

音声は保存されません。履歴は暗号化されずにパソコンに保存されます。履歴の保存は無効にできます。キーは Credential Manager、Keychain、Secret Service のいずれかに保存されます。初期設定では履歴の保存が有効です。

EN → RU のデモは API を呼び出さず、履歴も保存しません。リアルタイム翻訳のデータ処理は各社のアカウント設定に依存します。履歴を残さない場合は開始前に **このコンピューターに履歴を保存** のチェックを外してください。**設定を保存** を押して保存します。セッションを削除してもエクスポートしたファイルは残ります。

## プロファイルと更新

更新前にトレイから終了します。同じプロファイルで 2 つのバージョンを同時に実行しないでください。Interview Translator のパスとキーの名前空間を引き継ぎます。保存先を変更するには `BABELHACK_DATA_DIR` または旧変数 `INTERVIEW_TRANSLATOR_DATA_DIR` に絶対パスを設定します。OS のキー保管先は変わりません。

| オペレーティングシステム | `config.json` · `sessions/` · `app.log` · `models/` |
| --- | --- |
| Windows | `%APPDATA%\interview-translator` |
| macOS | `~/Library/Application Support/interview-translator` |
| Linux | `$XDG_CONFIG_HOME/interview-translator` / `~/.config/interview-translator` |

[インストール · SHA256SUMS.txt](PLATFORMS.md) · [システムトレイ](TRAY.md)

## 依存関係のチェック

`npm audit` · [audit-rust-dependencies.py](../../scripts/audit-rust-dependencies.py) · [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md) · [テストと監査](AUDIT.md)

---

[Русский](../ru/SECURITY.md) · [English](../en/SECURITY.md) · [Українська](../uk/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [Français](../fr/SECURITY.md) · [Español](../es/SECURITY.md) · [Português](../pt/SECURITY.md) · [Italiano](../it/SECURITY.md) · [Nederlands](../nl/SECURITY.md) · [Polski](../pl/SECURITY.md) · [Română](../ro/SECURITY.md) · **日本語** · [한국어](../ko/SECURITY.md) · [中文](../zh/SECURITY.md)
