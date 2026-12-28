# Installation · System requirements

[← Documentation](README.md)

**[Download · GitHub Releases](https://github.com/mr-lexus/babelhack/releases/latest)** · [Profile and upgrades](SECURITY.md)

Download one package and `SHA256SUMS.txt` from the same release. Before running it, compare its hash with the entry for that filename. Examples use 0.8.0. Stop if the values differ.

| Operating system | Download | Audio capture |
| --- | --- | --- |
| Windows 10/11 x64 | `BabelHack-0.8.0-windows-x64-setup.exe`<br>`BabelHack-0.8.0-windows-x64.exe` | WASAPI loopback |
| macOS 14.6+ Apple Silicon | `BabelHack-0.8.0-macos-arm64.dmg`<br>`BabelHack-0.8.0-macos-arm64.app.zip` | CoreAudio Process Tap |
| macOS 14.6+ Intel | `BabelHack-0.8.0-macos-x64.dmg`<br>`BabelHack-0.8.0-macos-x64.app.zip` | CoreAudio Process Tap |
| Linux x64 | `BabelHack-0.8.0-linux-x64.deb`<br>`BabelHack-0.8.0-linux-x64.rpm`<br>`BabelHack-0.8.0-linux-x64.AppImage` | PulseAudio / PipeWire |
| Linux ARM64 | `BabelHack-0.8.0-linux-arm64.deb`<br>`BabelHack-0.8.0-linux-arm64.rpm`<br>`BabelHack-0.8.0-linux-arm64.AppImage` | PulseAudio / PipeWire |

## Windows

Requires WebView2 Runtime. The build has no Authenticode signature. Windows may warn about an unknown publisher.

```powershell
Get-FileHash .\BabelHack-0.8.0-windows-x64-setup.exe -Algorithm SHA256
```

Run the installer or the standalone EXE. Both use the same system profile. Installing WebView2 may require internet access.

## macOS

Allow system audio capture. The subtitle window is opaque. The build is not notarized by Apple and may trigger a warning.

```sh
shasum -a 256 BabelHack-0.8.0-macos-arm64.dmg
```

Drag the app from the DMG to Applications or extract the archive there. The ad hoc signature does not verify the publisher. If capture is denied, allow system audio recording in Privacy & Security and restart the app.

## Linux

Requires WebKitGTK 4.1, PulseAudio or pipewire-pulse, and Secret Service. On Wayland, window placement depends on the compositor. Use a regular user D-Bus session and unlock the keyring. Packages are built on Ubuntu 22.04. Pick one installation method. For ARM64 replace `linux-x64` with `linux-arm64`.

**Debian / Ubuntu**

```sh
sha256sum BabelHack-0.8.0-linux-x64.deb
```

`sudo apt install ./BabelHack-0.8.0-linux-x64.deb`

**RPM**

```sh
sha256sum BabelHack-0.8.0-linux-x64.rpm
```

`sudo dnf install ./BabelHack-0.8.0-linux-x64.rpm`

**AppImage**

```sh
sha256sum BabelHack-0.8.0-linux-x64.AppImage
```

```sh
chmod +x BabelHack-0.8.0-linux-x64.AppImage
./BabelHack-0.8.0-linux-x64.AppImage
```

If FUSE is missing, launch the AppImage with `--appimage-extract-and-run`.

[System tray · AppIndicator](TRAY.md) · [Contributing](CONTRIBUTING.md) · [Report a bug](https://github.com/mr-lexus/babelhack/issues/new/choose)

---

[Русский](../ru/PLATFORMS.md) · **English** · [Українська](../uk/PLATFORMS.md) · [Deutsch](../de/PLATFORMS.md) · [Français](../fr/PLATFORMS.md) · [Español](../es/PLATFORMS.md) · [Português](../pt/PLATFORMS.md) · [Italiano](../it/PLATFORMS.md) · [Nederlands](../nl/PLATFORMS.md) · [Polski](../pl/PLATFORMS.md) · [Română](../ro/PLATFORMS.md) · [日本語](../ja/PLATFORMS.md) · [한국어](../ko/PLATFORMS.md) · [中文](../zh/PLATFORMS.md)
