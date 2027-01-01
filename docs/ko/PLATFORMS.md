# 설치 · 시스템 요구 사항

[← 문서](README.md)

**[다운로드 · GitHub Releases](https://github.com/mr-lexus/babelhack/releases/latest)** · [프로필 및 업데이트](SECURITY.md)

같은 릴리스에서 패키지 하나와 `SHA256SUMS.txt`를 받으세요. 실행 전에 파일 이름에 해당하는 해시와 비교하세요. 예시는 0.9.0 기준입니다. 값이 다르면 실행하지 마세요.

| 운영체제 | 다운로드 | 오디오 캡처 |
| --- | --- | --- |
| Windows 10/11 x64 | `BabelHack-0.9.0-windows-x64-setup.exe`<br>`BabelHack-0.9.0-windows-x64.exe` | WASAPI loopback |
| macOS 14.6+ Apple Silicon | `BabelHack-0.9.0-macos-arm64.dmg`<br>`BabelHack-0.9.0-macos-arm64.app.zip` | CoreAudio Process Tap |
| macOS 14.6+ Intel | `BabelHack-0.9.0-macos-x64.dmg`<br>`BabelHack-0.9.0-macos-x64.app.zip` | CoreAudio Process Tap |
| Linux x64 | `BabelHack-0.9.0-linux-x64.deb`<br>`BabelHack-0.9.0-linux-x64.rpm`<br>`BabelHack-0.9.0-linux-x64.AppImage` | PulseAudio / PipeWire |
| Linux ARM64 | `BabelHack-0.9.0-linux-arm64.deb`<br>`BabelHack-0.9.0-linux-arm64.rpm`<br>`BabelHack-0.9.0-linux-arm64.AppImage` | PulseAudio / PipeWire |

## Babel Hack Engines

앱에서 Whisper와 llama.cpp를 실행하려면 운영체제와 프로세서에 맞는 압축 파일을 따로 다운로드하세요. 클라우드 서비스나 직접 실행한 서버를 사용하는 경우에는 필요하지 않습니다.

| 운영체제 | 다운로드 |
| --- | --- |
| Windows 10/11 x64 | `BabelHack-0.9.0-windows-x64-engines.zip` |
| macOS 14.6+ Apple Silicon | `BabelHack-0.9.0-macos-arm64-engines.zip` |
| macOS 14.6+ Intel | `BabelHack-0.9.0-macos-x64-engines.zip` |
| Linux x64 | `BabelHack-0.9.0-linux-x64-engines.zip` |
| Linux ARM64 | `BabelHack-0.9.0-linux-arm64-engines.zip` |

압축 파일의 SHA-256 값을 확인하세요. 라이브러리와 라이선스가 포함된 `engines` 폴더를 아래 위치에 풀어 주세요. 모델은 따로 다운로드하거나 가져오세요. 설정에서 CPU를 선택하세요. macOS와 Linux에서는 실행 권한을 유지하세요.

- Windows · `engines` (실행 파일과 같은 위치)
- macOS · `~/Library/Application Support/BabelHack/engines`
- Linux · `~/.local/share/BabelHack/engines` (`$XDG_DATA_HOME/BabelHack/engines`)

[Babel Hack Engines](../../engines/README.md) · [Whisper GGML](https://huggingface.co/ggerganov/whisper.cpp) · [llama.cpp GGUF](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF)

## Windows

WebView2 Runtime이 필요합니다. Authenticode 서명이 없어 Windows에서 알 수 없는 게시자 경고가 표시될 수 있습니다.

```powershell
Get-FileHash .\BabelHack-0.9.0-windows-x64-setup.exe -Algorithm SHA256
```

설치 프로그램이나 단독 EXE를 실행하세요. 모두 같은 시스템 프로필을 사용합니다. WebView2 설치 시 인터넷 연결이 필요할 수 있습니다.

## macOS

시스템 오디오 캡처를 허용하세요. 자막 창은 불투명합니다. Apple의 공증을 받지 않은 버전이므로 실행 시 경고가 나타날 수 있습니다.

```sh
shasum -a 256 BabelHack-0.9.0-macos-arm64.dmg
```

DMG에서 앱을 응용 프로그램 폴더로 끌어오거나 그곳에 압축을 푸세요. 임시 서명으로는 게시자를 확인할 수 없습니다. 접근이 거부되면 개인정보 보호 및 보안에서 시스템 오디오 녹음을 허용하고 앱을 다시 시작하세요.

## Linux

WebKitGTK 4.1, PulseAudio 또는 pipewire-pulse, Secret Service가 필요합니다. Wayland에서 창 위치는 컴포지터에 따라 달라집니다. 사용자 D-Bus 세션에서 키 모음 잠금을 해제하세요. 패키지는 Ubuntu 22.04에서 빌드합니다. 설치 방법을 하나만 선택하세요. ARM64에서는 `linux-x64`를 `linux-arm64`로 바꾸세요.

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

FUSE가 없을 때 AppImage에 추가할 실행 옵션 `--appimage-extract-and-run`.

[시스템 트레이 · AppIndicator](TRAY.md) · [기여 방법](CONTRIBUTING.md) · [오류 신고](https://github.com/mr-lexus/babelhack/issues/new/choose)

---

[Русский](../ru/PLATFORMS.md) · [English](../en/PLATFORMS.md) · [Українська](../uk/PLATFORMS.md) · [Deutsch](../de/PLATFORMS.md) · [Français](../fr/PLATFORMS.md) · [Español](../es/PLATFORMS.md) · [Português](../pt/PLATFORMS.md) · [Italiano](../it/PLATFORMS.md) · [Nederlands](../nl/PLATFORMS.md) · [Polski](../pl/PLATFORMS.md) · [Română](../ro/PLATFORMS.md) · [日本語](../ja/PLATFORMS.md) · **한국어** · [中文](../zh/PLATFORMS.md)
