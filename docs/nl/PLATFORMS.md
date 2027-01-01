# Installatie · Systeemvereisten

[← Documentatie](README.md)

**[Downloaden · GitHub Releases](https://github.com/mr-lexus/babelhack/releases/latest)** · [Profiel en updates](SECURITY.md)

Download een pakket en `SHA256SUMS.txt` van dezelfde versie. Vergelijk de hash met de regel voor die bestandsnaam voordat je het bestand opent. De voorbeelden gebruiken 0.9.0. Voer het bestand bij een verschil niet uit.

| Besturingssysteem | Downloaden | Geluid vastleggen |
| --- | --- | --- |
| Windows 10/11 x64 | `BabelHack-0.9.0-windows-x64-setup.exe`<br>`BabelHack-0.9.0-windows-x64.exe` | WASAPI loopback |
| macOS 14.6+ Apple Silicon | `BabelHack-0.9.0-macos-arm64.dmg`<br>`BabelHack-0.9.0-macos-arm64.app.zip` | CoreAudio Process Tap |
| macOS 14.6+ Intel | `BabelHack-0.9.0-macos-x64.dmg`<br>`BabelHack-0.9.0-macos-x64.app.zip` | CoreAudio Process Tap |
| Linux x64 | `BabelHack-0.9.0-linux-x64.deb`<br>`BabelHack-0.9.0-linux-x64.rpm`<br>`BabelHack-0.9.0-linux-x64.AppImage` | PulseAudio / PipeWire |
| Linux ARM64 | `BabelHack-0.9.0-linux-arm64.deb`<br>`BabelHack-0.9.0-linux-arm64.rpm`<br>`BabelHack-0.9.0-linux-arm64.AppImage` | PulseAudio / PipeWire |

## Babel Hack Engines

Download het aparte archief voor je systeem en processor om Whisper en llama.cpp vanuit de app te starten. Voor clouddiensten en servers die je zelf start heb je dit archief niet nodig.

| Besturingssysteem | Downloaden |
| --- | --- |
| Windows 10/11 x64 | `BabelHack-0.9.0-windows-x64-engines.zip` |
| macOS 14.6+ Apple Silicon | `BabelHack-0.9.0-macos-arm64-engines.zip` |
| macOS 14.6+ Intel | `BabelHack-0.9.0-macos-x64-engines.zip` |
| Linux x64 | `BabelHack-0.9.0-linux-x64-engines.zip` |
| Linux ARM64 | `BabelHack-0.9.0-linux-arm64-engines.zip` |

Controleer de SHA-256-hash van het archief. Pak de map `engines` met bibliotheken en licenties uit op de aangegeven locatie. Download of importeer modellen apart. Kies CPU in de instellingen. Behoud de rechten om de bestanden uit te voeren op macOS en Linux.

- Windows · `engines` (naast het uitvoerbare bestand)
- macOS · `~/Library/Application Support/BabelHack/engines`
- Linux · `~/.local/share/BabelHack/engines` (`$XDG_DATA_HOME/BabelHack/engines`)

[Babel Hack Engines](../../engines/README.md) · [Whisper GGML](https://huggingface.co/ggerganov/whisper.cpp) · [llama.cpp GGUF](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF)

## Windows

WebView2 Runtime is vereist. Deze versie heeft geen Authenticode-handtekening. Windows kan waarschuwen voor een onbekende uitgever.

```powershell
Get-FileHash .\BabelHack-0.9.0-windows-x64-setup.exe -Algorithm SHA256
```

Start het installatieprogramma of het losse EXE-bestand. Beide gebruiken hetzelfde systeemprofiel. Voor de installatie van WebView2 kan internet nodig zijn.

## macOS

Geef toegang tot het systeemgeluid. Het venster is ondoorzichtig. Deze versie is niet door Apple genotariseerd. Bij het openen kan een waarschuwing verschijnen.

```sh
shasum -a 256 BabelHack-0.9.0-macos-arm64.dmg
```

Sleep de app uit het DMG-bestand naar Apps of pak het archief daar uit. De ad-hocondertekening bevestigt de uitgever niet. Bij geweigerde toegang geef je onder Privacy en beveiliging toestemming om systeemgeluid op te nemen. Start de app opnieuw.

## Linux

Vereist WebKitGTK 4.1, PulseAudio of pipewire-pulse en Secret Service. Onder Wayland bepaalt de compositor de vensterpositie. Gebruik een D-Bus-gebruikerssessie en ontgrendel de sleutelbos. De pakketten zijn gebouwd op Ubuntu 22.04. Kies één installatiemethode. Vervang voor ARM64 `linux-x64` door `linux-arm64`.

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

Start de AppImage zonder FUSE met de optie `--appimage-extract-and-run`.

[Systeemvak · AppIndicator](TRAY.md) · [Bijdragen](CONTRIBUTING.md) · [Een fout melden](https://github.com/mr-lexus/babelhack/issues/new/choose)

---

[Русский](../ru/PLATFORMS.md) · [English](../en/PLATFORMS.md) · [Українська](../uk/PLATFORMS.md) · [Deutsch](../de/PLATFORMS.md) · [Français](../fr/PLATFORMS.md) · [Español](../es/PLATFORMS.md) · [Português](../pt/PLATFORMS.md) · [Italiano](../it/PLATFORMS.md) · **Nederlands** · [Polski](../pl/PLATFORMS.md) · [Română](../ro/PLATFORMS.md) · [日本語](../ja/PLATFORMS.md) · [한국어](../ko/PLATFORMS.md) · [中文](../zh/PLATFORMS.md)
