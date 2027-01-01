# 安装 · 系统要求

[← 文档](README.md)

**[下载 · GitHub Releases](https://github.com/mr-lexus/babelhack/releases/latest)** · [用户配置与更新](SECURITY.md)

从同一版本下载一个安装包和 `SHA256SUMS.txt`。运行前核对哈希值是否与对应文件名所在行一致。下方以 0.9.0 为例。如不一致，请勿运行。

| 操作系统 | 下载 | 采集音频 |
| --- | --- | --- |
| Windows 10/11 x64 | `BabelHack-0.9.0-windows-x64-setup.exe`<br>`BabelHack-0.9.0-windows-x64.exe` | WASAPI loopback |
| macOS 14.6+ Apple Silicon | `BabelHack-0.9.0-macos-arm64.dmg`<br>`BabelHack-0.9.0-macos-arm64.app.zip` | CoreAudio Process Tap |
| macOS 14.6+ Intel | `BabelHack-0.9.0-macos-x64.dmg`<br>`BabelHack-0.9.0-macos-x64.app.zip` | CoreAudio Process Tap |
| Linux x64 | `BabelHack-0.9.0-linux-x64.deb`<br>`BabelHack-0.9.0-linux-x64.rpm`<br>`BabelHack-0.9.0-linux-x64.AppImage` | PulseAudio / PipeWire |
| Linux ARM64 | `BabelHack-0.9.0-linux-arm64.deb`<br>`BabelHack-0.9.0-linux-arm64.rpm`<br>`BabelHack-0.9.0-linux-arm64.AppImage` | PulseAudio / PipeWire |

## Babel Hack Engines

如需通过应用启动 Whisper 和 llama.cpp，请另行下载与操作系统和处理器匹配的压缩包。使用云服务或自行启动的服务器时无需安装此包。

| 操作系统 | 下载 |
| --- | --- |
| Windows 10/11 x64 | `BabelHack-0.9.0-windows-x64-engines.zip` |
| macOS 14.6+ Apple Silicon | `BabelHack-0.9.0-macos-arm64-engines.zip` |
| macOS 14.6+ Intel | `BabelHack-0.9.0-macos-x64-engines.zip` |
| Linux x64 | `BabelHack-0.9.0-linux-x64-engines.zip` |
| Linux ARM64 | `BabelHack-0.9.0-linux-arm64-engines.zip` |

核对压缩包的 SHA-256 值。将包含库和许可证的整个 `engines` 文件夹解压到以下位置。模型需另行下载或导入。请在设置中选择 CPU。 在 macOS 和 Linux 上请保留执行权限。

- Windows · `engines` (与可执行文件位于同一目录)
- macOS · `~/Library/Application Support/BabelHack/engines`
- Linux · `~/.local/share/BabelHack/engines` (`$XDG_DATA_HOME/BabelHack/engines`)

[Babel Hack Engines](../../engines/README.md) · [Whisper GGML](https://huggingface.co/ggerganov/whisper.cpp) · [llama.cpp GGUF](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF)

## Windows

需要 WebView2 Runtime。此版本没有 Authenticode 签名，Windows 可能会提示发布者未知。

```powershell
Get-FileHash .\BabelHack-0.9.0-windows-x64-setup.exe -Algorithm SHA256
```

运行安装程序或独立 EXE。两者使用同一份系统用户配置。安装 WebView2 可能需要联网。

## macOS

请允许采集系统音频。字幕窗口不透明。此版本未经 Apple 公证，启动时可能会出现警告。

```sh
shasum -a 256 BabelHack-0.9.0-macos-arm64.dmg
```

将应用从 DMG 拖到「应用程序」，或将压缩包解压至该目录。临时签名无法验证发布者身份。如果访问被拒绝，请在「隐私与安全性」中允许录制系统音频，然后重启应用。

## Linux

需要 WebKitGTK 4.1、PulseAudio 或 pipewire-pulse，以及 Secret Service。在 Wayland 下，窗口位置取决于合成器。 请使用用户级 D-Bus 会话并解锁密钥环。安装包在 Ubuntu 22.04 上构建。请任选一种安装方式。对于 ARM64，请将 `linux-x64` 替换为 `linux-arm64`。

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

没有 FUSE 时，请在启动 AppImage 时添加参数 `--appimage-extract-and-run`。

[系统托盘 · AppIndicator](TRAY.md) · [参与贡献](CONTRIBUTING.md) · [报告问题](https://github.com/mr-lexus/babelhack/issues/new/choose)

---

[Русский](../ru/PLATFORMS.md) · [English](../en/PLATFORMS.md) · [Українська](../uk/PLATFORMS.md) · [Deutsch](../de/PLATFORMS.md) · [Français](../fr/PLATFORMS.md) · [Español](../es/PLATFORMS.md) · [Português](../pt/PLATFORMS.md) · [Italiano](../it/PLATFORMS.md) · [Nederlands](../nl/PLATFORMS.md) · [Polski](../pl/PLATFORMS.md) · [Română](../ro/PLATFORMS.md) · [日本語](../ja/PLATFORMS.md) · [한국어](../ko/PLATFORMS.md) · **中文**
