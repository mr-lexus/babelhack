# Instalare · Cerințe de sistem

[← Documentație](README.md)

**[Descarcă · GitHub Releases](https://github.com/mr-lexus/babelhack/releases/latest)** · [Profil și actualizări](SECURITY.md)

Descarcă un pachet și `SHA256SUMS.txt` din aceeași versiune. Înainte de pornire, compară suma de control cu rândul pentru acel fișier. Exemplele folosesc versiunea 0.9.0. Dacă valorile diferă, nu executa fișierul.

| Sistem de operare | Descarcă | Captarea sunetului |
| --- | --- | --- |
| Windows 10/11 x64 | `BabelHack-0.9.0-windows-x64-setup.exe`<br>`BabelHack-0.9.0-windows-x64.exe` | WASAPI loopback |
| macOS 14.6+ Apple Silicon | `BabelHack-0.9.0-macos-arm64.dmg`<br>`BabelHack-0.9.0-macos-arm64.app.zip` | CoreAudio Process Tap |
| macOS 14.6+ Intel | `BabelHack-0.9.0-macos-x64.dmg`<br>`BabelHack-0.9.0-macos-x64.app.zip` | CoreAudio Process Tap |
| Linux x64 | `BabelHack-0.9.0-linux-x64.deb`<br>`BabelHack-0.9.0-linux-x64.rpm`<br>`BabelHack-0.9.0-linux-x64.AppImage` | PulseAudio / PipeWire |
| Linux ARM64 | `BabelHack-0.9.0-linux-arm64.deb`<br>`BabelHack-0.9.0-linux-arm64.rpm`<br>`BabelHack-0.9.0-linux-arm64.AppImage` | PulseAudio / PipeWire |

## Babel Hack Engines

Pentru a porni Whisper și llama.cpp din aplicație, descarcă arhiva separată pentru sistemul și procesorul tău. Serviciile cloud și serverele pe care le pornești singur nu au nevoie de ea.

| Sistem de operare | Descarcă |
| --- | --- |
| Windows 10/11 x64 | `BabelHack-0.9.0-windows-x64-engines.zip` |
| macOS 14.6+ Apple Silicon | `BabelHack-0.9.0-macos-arm64-engines.zip` |
| macOS 14.6+ Intel | `BabelHack-0.9.0-macos-x64-engines.zip` |
| Linux x64 | `BabelHack-0.9.0-linux-x64-engines.zip` |
| Linux ARM64 | `BabelHack-0.9.0-linux-arm64-engines.zip` |

Verifică suma SHA-256 a arhivei. Extrage directorul `engines` împreună cu bibliotecile și licențele în locul indicat. Descarcă sau importă separat modelele. Alege CPU în setări. Păstrează permisiunile de execuție pe macOS și Linux.

- Windows · `engines` (lângă executabil)
- macOS · `~/Library/Application Support/BabelHack/engines`
- Linux · `~/.local/share/BabelHack/engines` (`$XDG_DATA_HOME/BabelHack/engines`)

[Babel Hack Engines](../../engines/README.md) · [Whisper GGML](https://huggingface.co/ggerganov/whisper.cpp) · [llama.cpp GGUF](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF)

## Windows

Necesită WebView2 Runtime. Versiunea nu are semnătură Authenticode. Windows poate afișa un avertisment despre un editor necunoscut.

```powershell
Get-FileHash .\BabelHack-0.9.0-windows-x64-setup.exe -Algorithm SHA256
```

Pornește programul de instalare sau fișierul EXE independent. Ambele folosesc același profil de sistem. Instalarea WebView2 poate necesita internet.

## macOS

Permite captarea sunetului de sistem. Fereastra este opacă. Versiunea nu este notarizată de Apple și poate apărea un avertisment la pornire.

```sh
shasum -a 256 BabelHack-0.9.0-macos-arm64.dmg
```

Trage aplicația din DMG în Aplicații sau extrage arhiva acolo. Semnătura ad hoc nu confirmă identitatea editorului. Dacă accesul este refuzat, permite înregistrarea sunetului de sistem în Confidențialitate și securitate, apoi repornește aplicația.

## Linux

Necesită WebKitGTK 4.1, PulseAudio sau pipewire-pulse și Secret Service. Pe Wayland, poziția ferestrei depinde de compozitor. Folosește o sesiune D-Bus de utilizator și deblochează depozitul de chei. Pachetele sunt compilate pe Ubuntu 22.04. Alege o metodă de instalare. Pentru ARM64 înlocuiește `linux-x64` cu `linux-arm64`.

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

Dacă lipsește FUSE, pornește AppImage cu opțiunea `--appimage-extract-and-run`.

[Zona de notificare · AppIndicator](TRAY.md) · [Cum poți contribui](CONTRIBUTING.md) · [Raportează o eroare](https://github.com/mr-lexus/babelhack/issues/new/choose)

---

[Русский](../ru/PLATFORMS.md) · [English](../en/PLATFORMS.md) · [Українська](../uk/PLATFORMS.md) · [Deutsch](../de/PLATFORMS.md) · [Français](../fr/PLATFORMS.md) · [Español](../es/PLATFORMS.md) · [Português](../pt/PLATFORMS.md) · [Italiano](../it/PLATFORMS.md) · [Nederlands](../nl/PLATFORMS.md) · [Polski](../pl/PLATFORMS.md) · **Română** · [日本語](../ja/PLATFORMS.md) · [한국어](../ko/PLATFORMS.md) · [中文](../zh/PLATFORMS.md)
