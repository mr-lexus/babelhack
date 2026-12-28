# Installazione · Requisiti di sistema

[← Documentazione](README.md)

**[Scarica · GitHub Releases](https://github.com/mr-lexus/babelhack/releases/latest)** · [Profilo e aggiornamenti](SECURITY.md)

Scarica un pacchetto e `SHA256SUMS.txt` della stessa versione. Prima di eseguire il file, confronta il suo hash con la riga corrispondente. Gli esempi usano la versione 0.8.0. Se i valori differiscono, non eseguirlo.

| Sistema operativo | Scarica | Acquisizione audio |
| --- | --- | --- |
| Windows 10/11 x64 | `BabelHack-0.8.0-windows-x64-setup.exe`<br>`BabelHack-0.8.0-windows-x64.exe` | WASAPI loopback |
| macOS 14.6+ Apple Silicon | `BabelHack-0.8.0-macos-arm64.dmg`<br>`BabelHack-0.8.0-macos-arm64.app.zip` | CoreAudio Process Tap |
| macOS 14.6+ Intel | `BabelHack-0.8.0-macos-x64.dmg`<br>`BabelHack-0.8.0-macos-x64.app.zip` | CoreAudio Process Tap |
| Linux x64 | `BabelHack-0.8.0-linux-x64.deb`<br>`BabelHack-0.8.0-linux-x64.rpm`<br>`BabelHack-0.8.0-linux-x64.AppImage` | PulseAudio / PipeWire |
| Linux ARM64 | `BabelHack-0.8.0-linux-arm64.deb`<br>`BabelHack-0.8.0-linux-arm64.rpm`<br>`BabelHack-0.8.0-linux-arm64.AppImage` | PulseAudio / PipeWire |

## Windows

Richiede WebView2 Runtime. Questa versione non ha la firma Authenticode. Windows potrebbe segnalare un autore sconosciuto.

```powershell
Get-FileHash .\BabelHack-0.8.0-windows-x64-setup.exe -Algorithm SHA256
```

Avvia il programma di installazione o l’EXE autonomo. Entrambi usano lo stesso profilo di sistema. L’installazione di WebView2 può richiedere una connessione a Internet.

## macOS

Consenti l’acquisizione dell’audio di sistema. La finestra è opaca. Questa versione non è autenticata da Apple. All’avvio potrebbe comparire un avviso.

```sh
shasum -a 256 BabelHack-0.8.0-macos-arm64.dmg
```

Trascina l’app dal DMG in Applicazioni o estrai lì l’archivio. La firma ad hoc non identifica l’autore. Se l’accesso è negato, consenti la registrazione dell’audio di sistema in Privacy e sicurezza e riavvia l’app.

## Linux

Richiede WebKitGTK 4.1, PulseAudio o pipewire-pulse e Secret Service. Su Wayland la posizione della finestra dipende dal compositore. Usa una sessione utente D-Bus e sblocca il portachiavi. I pacchetti sono compilati su Ubuntu 22.04. Scegli un solo metodo di installazione. Per ARM64 sostituisci `linux-x64` con `linux-arm64`.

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

Se manca FUSE, avvia l’AppImage con l’opzione `--appimage-extract-and-run`.

[Area di notifica · AppIndicator](TRAY.md) · [Come contribuire](CONTRIBUTING.md) · [Segnala un errore](https://github.com/mr-lexus/babelhack/issues/new/choose)

---

[Русский](../ru/PLATFORMS.md) · [English](../en/PLATFORMS.md) · [Українська](../uk/PLATFORMS.md) · [Deutsch](../de/PLATFORMS.md) · [Français](../fr/PLATFORMS.md) · [Español](../es/PLATFORMS.md) · [Português](../pt/PLATFORMS.md) · **Italiano** · [Nederlands](../nl/PLATFORMS.md) · [Polski](../pl/PLATFORMS.md) · [Română](../ro/PLATFORMS.md) · [日本語](../ja/PLATFORMS.md) · [한국어](../ko/PLATFORMS.md) · [中文](../zh/PLATFORMS.md)
