# Instalación · Requisitos del sistema

[← Documentación](README.md)

**[Descargar · GitHub Releases](https://github.com/mr-lexus/babelhack/releases/latest)** · [Perfil y actualizaciones](SECURITY.md)

Descarga un paquete y `SHA256SUMS.txt` de la misma versión. Antes de ejecutar el archivo, compara su hash con la entrada correspondiente. Los ejemplos usan la versión 0.9.0. Si los valores difieren, no lo ejecutes.

| Sistema operativo | Descargar | Captura de audio |
| --- | --- | --- |
| Windows 10/11 x64 | `BabelHack-0.9.0-windows-x64-setup.exe`<br>`BabelHack-0.9.0-windows-x64.exe` | WASAPI loopback |
| macOS 14.6+ Apple Silicon | `BabelHack-0.9.0-macos-arm64.dmg`<br>`BabelHack-0.9.0-macos-arm64.app.zip` | CoreAudio Process Tap |
| macOS 14.6+ Intel | `BabelHack-0.9.0-macos-x64.dmg`<br>`BabelHack-0.9.0-macos-x64.app.zip` | CoreAudio Process Tap |
| Linux x64 | `BabelHack-0.9.0-linux-x64.deb`<br>`BabelHack-0.9.0-linux-x64.rpm`<br>`BabelHack-0.9.0-linux-x64.AppImage` | PulseAudio / PipeWire |
| Linux ARM64 | `BabelHack-0.9.0-linux-arm64.deb`<br>`BabelHack-0.9.0-linux-arm64.rpm`<br>`BabelHack-0.9.0-linux-arm64.AppImage` | PulseAudio / PipeWire |

## Babel Hack Engines

Para iniciar Whisper y llama.cpp desde la aplicación, descarga el archivo aparte para tu sistema y procesador. Los servicios en la nube y los servidores que inicias por tu cuenta no lo necesitan.

| Sistema operativo | Descargar |
| --- | --- |
| Windows 10/11 x64 | `BabelHack-0.9.0-windows-x64-engines.zip` |
| macOS 14.6+ Apple Silicon | `BabelHack-0.9.0-macos-arm64-engines.zip` |
| macOS 14.6+ Intel | `BabelHack-0.9.0-macos-x64-engines.zip` |
| Linux x64 | `BabelHack-0.9.0-linux-x64-engines.zip` |
| Linux ARM64 | `BabelHack-0.9.0-linux-arm64-engines.zip` |

Verifica el hash SHA-256 del archivo. Extrae la carpeta `engines` con las bibliotecas y licencias en la ubicación indicada. Descarga o importa los modelos por separado. Elige CPU en los ajustes. Conserva los permisos de ejecución en macOS y Linux.

- Windows · `engines` (junto al ejecutable)
- macOS · `~/Library/Application Support/BabelHack/engines`
- Linux · `~/.local/share/BabelHack/engines` (`$XDG_DATA_HOME/BabelHack/engines`)

[Babel Hack Engines](../../engines/README.md) · [Whisper GGML](https://huggingface.co/ggerganov/whisper.cpp) · [llama.cpp GGUF](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF)

## Windows

Requiere WebView2 Runtime. Esta versión no tiene firma Authenticode. Windows puede avisar de un editor desconocido.

```powershell
Get-FileHash .\BabelHack-0.9.0-windows-x64-setup.exe -Algorithm SHA256
```

Ejecuta el instalador o el EXE independiente. Ambos usan el mismo perfil del sistema. La instalación de WebView2 puede requerir conexión a internet.

## macOS

Permite la captura de audio del sistema. La ventana es opaca. Esta versión no tiene certificación notarial de Apple y puede aparecer un aviso al abrirla.

```sh
shasum -a 256 BabelHack-0.9.0-macos-arm64.dmg
```

Arrastra la aplicación del DMG a Aplicaciones o descomprime el archivo en esa carpeta. La firma ad hoc no acredita al editor. Si se deniega el acceso, permite grabar audio del sistema en Privacidad y seguridad y reinicia la aplicación.

## Linux

Requiere WebKitGTK 4.1, PulseAudio o pipewire-pulse y Secret Service. En Wayland, la posición de la ventana depende del compositor. Usa una sesión de usuario de D-Bus y desbloquea el llavero. Los paquetes se compilan en Ubuntu 22.04. Elige un método de instalación. Para ARM64 sustituye `linux-x64` por `linux-arm64`.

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

Si falta FUSE, ejecuta la AppImage con la opción `--appimage-extract-and-run`.

[Bandeja del sistema · AppIndicator](TRAY.md) · [Cómo contribuir](CONTRIBUTING.md) · [Informar de un error](https://github.com/mr-lexus/babelhack/issues/new/choose)

---

[Русский](../ru/PLATFORMS.md) · [English](../en/PLATFORMS.md) · [Українська](../uk/PLATFORMS.md) · [Deutsch](../de/PLATFORMS.md) · [Français](../fr/PLATFORMS.md) · **Español** · [Português](../pt/PLATFORMS.md) · [Italiano](../it/PLATFORMS.md) · [Nederlands](../nl/PLATFORMS.md) · [Polski](../pl/PLATFORMS.md) · [Română](../ro/PLATFORMS.md) · [日本語](../ja/PLATFORMS.md) · [한국어](../ko/PLATFORMS.md) · [中文](../zh/PLATFORMS.md)
