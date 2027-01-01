# Instalação · Requisitos do sistema

[← Documentação](README.md)

**[Baixar · GitHub Releases](https://github.com/mr-lexus/babelhack/releases/latest)** · [Perfil e atualizações](SECURITY.md)

Baixe um pacote e `SHA256SUMS.txt` da mesma versão. Antes de executar o arquivo, compare o hash com a linha que contém o nome dele. Os exemplos usam a versão 0.9.0. Se os valores forem diferentes, não execute o arquivo.

| Sistema operacional | Baixar | Captura de áudio |
| --- | --- | --- |
| Windows 10/11 x64 | `BabelHack-0.9.0-windows-x64-setup.exe`<br>`BabelHack-0.9.0-windows-x64.exe` | WASAPI loopback |
| macOS 14.6+ Apple Silicon | `BabelHack-0.9.0-macos-arm64.dmg`<br>`BabelHack-0.9.0-macos-arm64.app.zip` | CoreAudio Process Tap |
| macOS 14.6+ Intel | `BabelHack-0.9.0-macos-x64.dmg`<br>`BabelHack-0.9.0-macos-x64.app.zip` | CoreAudio Process Tap |
| Linux x64 | `BabelHack-0.9.0-linux-x64.deb`<br>`BabelHack-0.9.0-linux-x64.rpm`<br>`BabelHack-0.9.0-linux-x64.AppImage` | PulseAudio / PipeWire |
| Linux ARM64 | `BabelHack-0.9.0-linux-arm64.deb`<br>`BabelHack-0.9.0-linux-arm64.rpm`<br>`BabelHack-0.9.0-linux-arm64.AppImage` | PulseAudio / PipeWire |

## Babel Hack Engines

Para iniciar o Whisper e o llama.cpp pelo aplicativo, baixe o arquivo separado para seu sistema e processador. Serviços em nuvem e servidores que você inicia por conta própria dispensam esse arquivo.

| Sistema operacional | Baixar |
| --- | --- |
| Windows 10/11 x64 | `BabelHack-0.9.0-windows-x64-engines.zip` |
| macOS 14.6+ Apple Silicon | `BabelHack-0.9.0-macos-arm64-engines.zip` |
| macOS 14.6+ Intel | `BabelHack-0.9.0-macos-x64-engines.zip` |
| Linux x64 | `BabelHack-0.9.0-linux-x64-engines.zip` |
| Linux ARM64 | `BabelHack-0.9.0-linux-arm64-engines.zip` |

Confira o hash SHA-256 do arquivo. Extraia a pasta `engines` com as bibliotecas e licenças no local indicado. Baixe ou importe os modelos separadamente. Selecione CPU nas configurações. Mantenha as permissões de execução no macOS e no Linux.

- Windows · `engines` (ao lado do executável)
- macOS · `~/Library/Application Support/BabelHack/engines`
- Linux · `~/.local/share/BabelHack/engines` (`$XDG_DATA_HOME/BabelHack/engines`)

[Babel Hack Engines](../../engines/README.md) · [Whisper GGML](https://huggingface.co/ggerganov/whisper.cpp) · [llama.cpp GGUF](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF)

## Windows

Requer WebView2 Runtime. A versão não tem assinatura Authenticode. O Windows pode avisar que o fornecedor é desconhecido.

```powershell
Get-FileHash .\BabelHack-0.9.0-windows-x64-setup.exe -Algorithm SHA256
```

Execute o instalador ou o EXE independente. Ambos usam o mesmo perfil do sistema. A instalação do WebView2 pode exigir acesso à internet.

## macOS

Permita a captura do áudio do sistema. A janela é opaca. A versão não passou pela verificação notarial da Apple e pode gerar um aviso ao abrir.

```sh
shasum -a 256 BabelHack-0.9.0-macos-arm64.dmg
```

Arraste o aplicativo do DMG para Aplicativos ou extraia o arquivo nessa pasta. A assinatura ad hoc não comprova a identidade do fornecedor. Se o acesso for negado, permita a gravação do áudio do sistema em Privacidade e Segurança e reinicie o aplicativo.

## Linux

Requer WebKitGTK 4.1, PulseAudio ou pipewire-pulse e Secret Service. No Wayland, a posição da janela depende do compositor. Use uma sessão de usuário do D-Bus e desbloqueie o chaveiro. Os pacotes são compilados no Ubuntu 22.04. Escolha um método de instalação. Para ARM64, substitua `linux-x64` por `linux-arm64`.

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

Se não houver FUSE, execute o AppImage com a opção `--appimage-extract-and-run`.

[Bandeja do sistema · AppIndicator](TRAY.md) · [Como contribuir](CONTRIBUTING.md) · [Relatar um erro](https://github.com/mr-lexus/babelhack/issues/new/choose)

---

[Русский](../ru/PLATFORMS.md) · [English](../en/PLATFORMS.md) · [Українська](../uk/PLATFORMS.md) · [Deutsch](../de/PLATFORMS.md) · [Français](../fr/PLATFORMS.md) · [Español](../es/PLATFORMS.md) · **Português** · [Italiano](../it/PLATFORMS.md) · [Nederlands](../nl/PLATFORMS.md) · [Polski](../pl/PLATFORMS.md) · [Română](../ro/PLATFORMS.md) · [日本語](../ja/PLATFORMS.md) · [한국어](../ko/PLATFORMS.md) · [中文](../zh/PLATFORMS.md)
