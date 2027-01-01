# インストール · システム要件

[← ドキュメント](README.md)

**[ダウンロード · GitHub Releases](https://github.com/mr-lexus/babelhack/releases/latest)** · [プロファイルと更新](SECURITY.md)

同じリリースからパッケージを 1 つと `SHA256SUMS.txt` をダウンロードします。起動前に、該当するファイル名の行とハッシュ値を照合してください。以下の例は 0.9.0 用です。値が異なる場合は実行しないでください。

| オペレーティングシステム | ダウンロード | 音声の取得 |
| --- | --- | --- |
| Windows 10/11 x64 | `BabelHack-0.9.0-windows-x64-setup.exe`<br>`BabelHack-0.9.0-windows-x64.exe` | WASAPI loopback |
| macOS 14.6+ Apple Silicon | `BabelHack-0.9.0-macos-arm64.dmg`<br>`BabelHack-0.9.0-macos-arm64.app.zip` | CoreAudio Process Tap |
| macOS 14.6+ Intel | `BabelHack-0.9.0-macos-x64.dmg`<br>`BabelHack-0.9.0-macos-x64.app.zip` | CoreAudio Process Tap |
| Linux x64 | `BabelHack-0.9.0-linux-x64.deb`<br>`BabelHack-0.9.0-linux-x64.rpm`<br>`BabelHack-0.9.0-linux-x64.AppImage` | PulseAudio / PipeWire |
| Linux ARM64 | `BabelHack-0.9.0-linux-arm64.deb`<br>`BabelHack-0.9.0-linux-arm64.rpm`<br>`BabelHack-0.9.0-linux-arm64.AppImage` | PulseAudio / PipeWire |

## Babel Hack Engines

アプリから Whisper と llama.cpp を起動する場合は、OS と CPU に合ったアーカイブを別途ダウンロードします。クラウドサービスや自分で起動したサーバーを使う場合は不要です。

| オペレーティングシステム | ダウンロード |
| --- | --- |
| Windows 10/11 x64 | `BabelHack-0.9.0-windows-x64-engines.zip` |
| macOS 14.6+ Apple Silicon | `BabelHack-0.9.0-macos-arm64-engines.zip` |
| macOS 14.6+ Intel | `BabelHack-0.9.0-macos-x64-engines.zip` |
| Linux x64 | `BabelHack-0.9.0-linux-x64-engines.zip` |
| Linux ARM64 | `BabelHack-0.9.0-linux-arm64-engines.zip` |

アーカイブの SHA-256 を確認し、ライブラリとライセンスを含む `engines` フォルダーを下記の場所に展開します。モデルは別途ダウンロードまたはインポートします。設定で CPU を選んでください。 macOS と Linux では実行権限を維持してください。

- Windows · `engines` (実行ファイルと同じ場所)
- macOS · `~/Library/Application Support/BabelHack/engines`
- Linux · `~/.local/share/BabelHack/engines` (`$XDG_DATA_HOME/BabelHack/engines`)

[Babel Hack Engines](../../engines/README.md) · [Whisper GGML](https://huggingface.co/ggerganov/whisper.cpp) · [llama.cpp GGUF](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF)

## Windows

WebView2 Runtime が必要です。Authenticode 署名がないため、Windows が発行元不明の警告を表示する場合があります。

```powershell
Get-FileHash .\BabelHack-0.9.0-windows-x64-setup.exe -Algorithm SHA256
```

インストーラーまたは単体の EXE を起動します。どちらも同じシステムプロファイルを使います。WebView2 のインストールにはインターネット接続が必要な場合があります。

## macOS

システム音声の取得を許可してください。字幕ウィンドウは不透明です。Apple の公証を受けていないため、起動時に警告が出る場合があります。

```sh
shasum -a 256 BabelHack-0.9.0-macos-arm64.dmg
```

DMG からアプリを「アプリケーション」にドラッグするか、そこでアーカイブを展開します。アドホック署名では配布元を確認できません。アクセスが拒否された場合は「プライバシーとセキュリティ」でシステム音声の録音を許可し、アプリを再起動します。

## Linux

WebKitGTK 4.1、PulseAudio または pipewire-pulse、Secret Service が必要です。Wayland ではウィンドウの位置はコンポジターに依存します。 ユーザーの D-Bus セッションでキーリングのロックを解除してください。パッケージは Ubuntu 22.04 でビルドしています。インストール方法を 1 つ選びます。ARM64 では `linux-x64` を `linux-arm64` に置き換えます。

**Debian / Ubuntu**

```sh
sha256sum BabelHack-0.9.0-linux-x64.deb
```

`sudo apt install ./BabelHack-0.9.0-linux-x64.deb`

**RPM**

```sh
sha256sum BabelHack-0.9.0-linux-x64.rpm
```

`sudo dnf install ./BabelHack-0.9.0-linux-x64.rpm`

**AppImage**

```sh
sha256sum BabelHack-0.9.0-linux-x64.AppImage
```

```sh
chmod +x BabelHack-0.9.0-linux-x64.AppImage
./BabelHack-0.9.0-linux-x64.AppImage
```

FUSE がない場合の AppImage 起動オプション `--appimage-extract-and-run`。

[システムトレイ · AppIndicator](TRAY.md) · [開発への参加](CONTRIBUTING.md) · [不具合を報告](https://github.com/mr-lexus/babelhack/issues/new/choose)

---

[Русский](../ru/PLATFORMS.md) · [English](../en/PLATFORMS.md) · [Українська](../uk/PLATFORMS.md) · [Deutsch](../de/PLATFORMS.md) · [Français](../fr/PLATFORMS.md) · [Español](../es/PLATFORMS.md) · [Português](../pt/PLATFORMS.md) · [Italiano](../it/PLATFORMS.md) · [Nederlands](../nl/PLATFORMS.md) · [Polski](../pl/PLATFORMS.md) · [Română](../ro/PLATFORMS.md) · **日本語** · [한국어](../ko/PLATFORMS.md) · [中文](../zh/PLATFORMS.md)
