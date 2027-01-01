# デスクトップ版のリリース手順

[← ドキュメント](README.md)

以下のファイルでバージョンを統一します。`package-lock.json` ではルートと `packages[""]` の両方を更新します。

[package.json](../../package.json) · [package-lock.json](../../package-lock.json) · [src-tauri/Cargo.toml](../../src-tauri/Cargo.toml) · [src-tauri/Cargo.lock](../../src-tauri/Cargo.lock) · [src-tauri/tauri.conf.json](../../src-tauri/tauri.conf.json)

変更履歴を更新し、各言語の `docs/<lang>/releases/<version>.md` を作成します。リリースノートには絶対リンクを使います。GitHub の下書きにはロシア語版が使われます。

```sh
node scripts/check-docs.mjs
```

チェックを実行し、変更を `main` にマージしてからワークフローを手動で開始します。

```sh
gh workflow run desktop.yml --ref main -f release=true
```

[Desktop builds](../../.github/workflows/desktop.yml) · リポジトリへの書き込み権限があるのはリリースジョブだけです。`GITHUB_TOKEN` を使用し、`main` で `release=true` を指定して手動実行した場合に起動します。プルリクエストからはリリースを作成できません。

## 下書きの確認

画面のテストと 5 種類のネイティブビルドが完了するまで待ちます。macOS では `codesign` で整合性を、`lipo` でアーキテクチャを確認します。署名はアドホック方式で Apple の公証はありません。Windows 版には Authenticode 署名がありません。署名用の鍵は Git に登録しないでください。

スクリプトがパッケージを集め、バージョン、ファイル名、サイズを検証し、`SHA256SUMS.txt` を生成します。下書きにパッケージが 17 個とチェックサムファイルがあることを確認します。

12 × Babel Hack + 5 × [Babel Hack Engines](../../engines/README.md) + `SHA256SUMS.txt`

[scripts/package-engines.py](../../scripts/package-engines.py) · [scripts/collect-release.py](../../scripts/collect-release.py) · [scripts/verify-release.py](../../scripts/verify-release.py)

リリースノート、テスト済みのコミット、CI の結果を照合します。手元の端末でインストールとデモを試します。公開時は `<version>` を実際のバージョン番号に置き換えます。

```sh
gh release edit "v<version>" --draft=false --latest
```

修正版には新しいバージョン番号を使います。公開後に [ウェブサイト](WEBSITE.md) を更新します。

---

[Русский](../ru/RELEASING.md) · [English](../en/RELEASING.md) · [Українська](../uk/RELEASING.md) · [Deutsch](../de/RELEASING.md) · [Français](../fr/RELEASING.md) · [Español](../es/RELEASING.md) · [Português](../pt/RELEASING.md) · [Italiano](../it/RELEASING.md) · [Nederlands](../nl/RELEASING.md) · [Polski](../pl/RELEASING.md) · [Română](../ro/RELEASING.md) · **日本語** · [한국어](../ko/RELEASING.md) · [中文](../zh/RELEASING.md)
