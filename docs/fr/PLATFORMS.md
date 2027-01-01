# Installation · Configuration requise

[← Documentation](README.md)

**[Télécharger · GitHub Releases](https://github.com/mr-lexus/babelhack/releases/latest)** · [Profil et mises à jour](SECURITY.md)

Téléchargez un paquet et `SHA256SUMS.txt` de la même version. Avant de lancer le fichier, comparez son empreinte avec la ligne correspondante. Les exemples utilisent la version 0.9.0. En cas de différence, ne lancez pas le fichier.

| Système d’exploitation | Télécharger | Capture audio |
| --- | --- | --- |
| Windows 10/11 x64 | `BabelHack-0.9.0-windows-x64-setup.exe`<br>`BabelHack-0.9.0-windows-x64.exe` | WASAPI loopback |
| macOS 14.6+ Apple Silicon | `BabelHack-0.9.0-macos-arm64.dmg`<br>`BabelHack-0.9.0-macos-arm64.app.zip` | CoreAudio Process Tap |
| macOS 14.6+ Intel | `BabelHack-0.9.0-macos-x64.dmg`<br>`BabelHack-0.9.0-macos-x64.app.zip` | CoreAudio Process Tap |
| Linux x64 | `BabelHack-0.9.0-linux-x64.deb`<br>`BabelHack-0.9.0-linux-x64.rpm`<br>`BabelHack-0.9.0-linux-x64.AppImage` | PulseAudio / PipeWire |
| Linux ARM64 | `BabelHack-0.9.0-linux-arm64.deb`<br>`BabelHack-0.9.0-linux-arm64.rpm`<br>`BabelHack-0.9.0-linux-arm64.AppImage` | PulseAudio / PipeWire |

## Babel Hack Engines

Pour lancer Whisper et llama.cpp depuis l’application, téléchargez l’archive distincte pour votre système et votre processeur. Elle est facultative si vous utilisez un service cloud ou votre propre serveur.

| Système d’exploitation | Télécharger |
| --- | --- |
| Windows 10/11 x64 | `BabelHack-0.9.0-windows-x64-engines.zip` |
| macOS 14.6+ Apple Silicon | `BabelHack-0.9.0-macos-arm64-engines.zip` |
| macOS 14.6+ Intel | `BabelHack-0.9.0-macos-x64-engines.zip` |
| Linux x64 | `BabelHack-0.9.0-linux-x64-engines.zip` |
| Linux ARM64 | `BabelHack-0.9.0-linux-arm64-engines.zip` |

Vérifiez la somme SHA-256 de l’archive. Extrayez le dossier `engines` avec ses bibliothèques et licences à l’emplacement indiqué. Téléchargez ou importez les modèles séparément. Choisissez le processeur (CPU) dans les paramètres. Conservez les droits d’exécution sous macOS et Linux.

- Windows · `engines` (à côté de l’exécutable)
- macOS · `~/Library/Application Support/BabelHack/engines`
- Linux · `~/.local/share/BabelHack/engines` (`$XDG_DATA_HOME/BabelHack/engines`)

[Babel Hack Engines](../../engines/README.md) · [Whisper GGML](https://huggingface.co/ggerganov/whisper.cpp) · [llama.cpp GGUF](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF)

## Windows

WebView2 Runtime est requis. Cette version ne porte pas de signature Authenticode. Windows peut signaler un éditeur inconnu.

```powershell
Get-FileHash .\BabelHack-0.9.0-windows-x64-setup.exe -Algorithm SHA256
```

Lancez le programme d’installation ou l’EXE autonome. Les deux utilisent le même profil système. L’installation de WebView2 peut nécessiter un accès à Internet.

## macOS

Autorisez la capture du son système. La fenêtre est opaque. Apple n’a pas notarié cette version. Un avertissement peut apparaître au lancement.

```sh
shasum -a 256 BabelHack-0.9.0-macos-arm64.dmg
```

Glissez l’application du DMG vers Applications ou décompressez l’archive dans ce dossier. La signature ad hoc ne confirme pas l’identité de l’éditeur. En cas de refus, autorisez l’enregistrement du son système dans Confidentialité et sécurité, puis relancez l’application.

## Linux

Nécessite WebKitGTK 4.1, PulseAudio ou pipewire-pulse et Secret Service. Sous Wayland, le placement dépend du compositeur. Utilisez une session D-Bus utilisateur et déverrouillez le trousseau. Les paquets sont construits sous Ubuntu 22.04. Choisissez une seule méthode d’installation. Pour ARM64, remplacez `linux-x64` par `linux-arm64`.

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

Sans FUSE, lancez l’AppImage avec l’option `--appimage-extract-and-run`.

[Zone de notification · AppIndicator](TRAY.md) · [Contribuer](CONTRIBUTING.md) · [Signaler un problème](https://github.com/mr-lexus/babelhack/issues/new/choose)

---

[Русский](../ru/PLATFORMS.md) · [English](../en/PLATFORMS.md) · [Українська](../uk/PLATFORMS.md) · [Deutsch](../de/PLATFORMS.md) · **Français** · [Español](../es/PLATFORMS.md) · [Português](../pt/PLATFORMS.md) · [Italiano](../it/PLATFORMS.md) · [Nederlands](../nl/PLATFORMS.md) · [Polski](../pl/PLATFORMS.md) · [Română](../ro/PLATFORMS.md) · [日本語](../ja/PLATFORMS.md) · [한국어](../ko/PLATFORMS.md) · [中文](../zh/PLATFORMS.md)
