# Installation · Systemanforderungen

[← Dokumentation](README.md)

**[Download · GitHub Releases](https://github.com/mr-lexus/babelhack/releases/latest)** · [Profil und Updates](SECURITY.md)

Ein Paket und `SHA256SUMS.txt` aus derselben Version herunterladen. Vor dem Start den Hash mit dem Eintrag für diesen Dateinamen vergleichen. Die Beispiele verwenden 0.9.0. Bei Abweichungen die Datei nicht ausführen.

| Betriebssystem | Download | Audioaufnahme |
| --- | --- | --- |
| Windows 10/11 x64 | `BabelHack-0.9.0-windows-x64-setup.exe`<br>`BabelHack-0.9.0-windows-x64.exe` | WASAPI loopback |
| macOS 14.6+ Apple Silicon | `BabelHack-0.9.0-macos-arm64.dmg`<br>`BabelHack-0.9.0-macos-arm64.app.zip` | CoreAudio Process Tap |
| macOS 14.6+ Intel | `BabelHack-0.9.0-macos-x64.dmg`<br>`BabelHack-0.9.0-macos-x64.app.zip` | CoreAudio Process Tap |
| Linux x64 | `BabelHack-0.9.0-linux-x64.deb`<br>`BabelHack-0.9.0-linux-x64.rpm`<br>`BabelHack-0.9.0-linux-x64.AppImage` | PulseAudio / PipeWire |
| Linux ARM64 | `BabelHack-0.9.0-linux-arm64.deb`<br>`BabelHack-0.9.0-linux-arm64.rpm`<br>`BabelHack-0.9.0-linux-arm64.AppImage` | PulseAudio / PipeWire |

## Babel Hack Engines

Um Whisper und llama.cpp aus der App zu starten, laden Sie das separate Archiv für Ihr System und Ihren Prozessor herunter. Für Cloud-Dienste und selbst gestartete Server ist es nicht erforderlich.

| Betriebssystem | Download |
| --- | --- |
| Windows 10/11 x64 | `BabelHack-0.9.0-windows-x64-engines.zip` |
| macOS 14.6+ Apple Silicon | `BabelHack-0.9.0-macos-arm64-engines.zip` |
| macOS 14.6+ Intel | `BabelHack-0.9.0-macos-x64-engines.zip` |
| Linux x64 | `BabelHack-0.9.0-linux-x64-engines.zip` |
| Linux ARM64 | `BabelHack-0.9.0-linux-arm64-engines.zip` |

Prüfen Sie die SHA-256-Prüfsumme. Entpacken Sie den Ordner `engines` mit Bibliotheken und Lizenzen am angegebenen Ort. Laden oder importieren Sie die Modelle separat. Wählen Sie in den Einstellungen CPU. Behalten Sie unter macOS und Linux die Ausführungsrechte bei.

- Windows · `engines` (neben der Programmdatei)
- macOS · `~/Library/Application Support/BabelHack/engines`
- Linux · `~/.local/share/BabelHack/engines` (`$XDG_DATA_HOME/BabelHack/engines`)

[Babel Hack Engines](../../engines/README.md) · [Whisper GGML](https://huggingface.co/ggerganov/whisper.cpp) · [llama.cpp GGUF](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF)

## Windows

WebView2 Runtime ist erforderlich. Die Authenticode-Signatur fehlt. Windows kann vor einem unbekannten Herausgeber warnen.

```powershell
Get-FileHash .\BabelHack-0.9.0-windows-x64-setup.exe -Algorithm SHA256
```

Installationsprogramm oder einzelne EXE starten. Beide verwenden dasselbe Systemprofil. Für die Installation von WebView2 kann ein Internetzugang nötig sein.

## macOS

Den Zugriff auf Systemaudio erlauben. Das Untertitelfenster ist undurchsichtig. Die Version wurde von Apple nicht notarisiert. Beim Start kann eine Warnung erscheinen.

```sh
shasum -a 256 BabelHack-0.9.0-macos-arm64.dmg
```

Die App aus dem DMG in den Ordner Programme ziehen oder das Archiv dort entpacken. Die Ad-hoc-Signatur bestätigt den Herausgeber nicht. Bei verweigertem Zugriff unter „Datenschutz & Sicherheit“ die Aufnahme von Systemaudio zulassen und die App neu starten.

## Linux

Erfordert WebKitGTK 4.1, PulseAudio oder pipewire-pulse sowie Secret Service. Unter Wayland bestimmt der Compositor die Fensterposition. Eine D-Bus-Benutzersitzung verwenden und den Schlüsselbund entsperren. Die Pakete entstehen unter Ubuntu 22.04. Eine Installationsmethode wählen. Für ARM64 `linux-x64` durch `linux-arm64` ersetzen.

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

Ohne FUSE das AppImage mit dieser Option starten `--appimage-extract-and-run`.

[Infobereich · AppIndicator](TRAY.md) · [Mitwirken](CONTRIBUTING.md) · [Fehler melden](https://github.com/mr-lexus/babelhack/issues/new/choose)

---

[Русский](../ru/PLATFORMS.md) · [English](../en/PLATFORMS.md) · [Українська](../uk/PLATFORMS.md) · **Deutsch** · [Français](../fr/PLATFORMS.md) · [Español](../es/PLATFORMS.md) · [Português](../pt/PLATFORMS.md) · [Italiano](../it/PLATFORMS.md) · [Nederlands](../nl/PLATFORMS.md) · [Polski](../pl/PLATFORMS.md) · [Română](../ro/PLATFORMS.md) · [日本語](../ja/PLATFORMS.md) · [한국어](../ko/PLATFORMS.md) · [中文](../zh/PLATFORMS.md)
