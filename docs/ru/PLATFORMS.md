# Установка · Системные требования

[← Документация](README.md)

**[Скачать · GitHub Releases](https://github.com/mr-lexus/babelhack/releases/latest)** · [Профиль и обновление](SECURITY.md)

Скачайте один пакет и `SHA256SUMS.txt` из одного выпуска. До запуска сравните хеш файла со строкой для его имени. Ниже приведены примеры для 0.9.0. Если значения различаются, не запускайте файл.

| Операционная система | Скачать | Захват звука |
| --- | --- | --- |
| Windows 10/11 x64 | `BabelHack-0.9.0-windows-x64-setup.exe`<br>`BabelHack-0.9.0-windows-x64.exe` | WASAPI loopback |
| macOS 14.6+ Apple Silicon | `BabelHack-0.9.0-macos-arm64.dmg`<br>`BabelHack-0.9.0-macos-arm64.app.zip` | CoreAudio Process Tap |
| macOS 14.6+ Intel | `BabelHack-0.9.0-macos-x64.dmg`<br>`BabelHack-0.9.0-macos-x64.app.zip` | CoreAudio Process Tap |
| Linux x64 | `BabelHack-0.9.0-linux-x64.deb`<br>`BabelHack-0.9.0-linux-x64.rpm`<br>`BabelHack-0.9.0-linux-x64.AppImage` | PulseAudio / PipeWire |
| Linux ARM64 | `BabelHack-0.9.0-linux-arm64.deb`<br>`BabelHack-0.9.0-linux-arm64.rpm`<br>`BabelHack-0.9.0-linux-arm64.AppImage` | PulseAudio / PipeWire |

## Babel Hack Engines

Для запуска Whisper и llama.cpp из приложения скачайте отдельный архив для своей системы и архитектуры. Облачным сервисам и самостоятельно запущенным серверам он не нужен.

| Операционная система | Скачать |
| --- | --- |
| Windows 10/11 x64 | `BabelHack-0.9.0-windows-x64-engines.zip` |
| macOS 14.6+ Apple Silicon | `BabelHack-0.9.0-macos-arm64-engines.zip` |
| macOS 14.6+ Intel | `BabelHack-0.9.0-macos-x64-engines.zip` |
| Linux x64 | `BabelHack-0.9.0-linux-x64-engines.zip` |
| Linux ARM64 | `BabelHack-0.9.0-linux-arm64-engines.zip` |

Сверьте SHA-256 архива. Распакуйте папку `engines` вместе с библиотеками и лицензиями по указанному пути. Модели скачайте или импортируйте отдельно. В настройках выберите CPU. Сохраните права на исполнение в macOS и Linux.

- Windows · `engines` (рядом с исполняемым файлом)
- macOS · `~/Library/Application Support/BabelHack/engines`
- Linux · `~/.local/share/BabelHack/engines` (`$XDG_DATA_HOME/BabelHack/engines`)

[Babel Hack Engines](../../engines/README.md) · [Whisper GGML](https://huggingface.co/ggerganov/whisper.cpp) · [llama.cpp GGUF](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF)

## Windows

Нужен WebView2 Runtime. У сборки нет подписи Authenticode. Windows может предупредить о неизвестном издателе.

```powershell
Get-FileHash .\BabelHack-0.9.0-windows-x64-setup.exe -Algorithm SHA256
```

Запустите установщик или отдельный EXE. Оба используют один системный профиль. Для установки WebView2 может понадобиться интернет.

## macOS

Разрешите захват системного звука. Окно субтитров непрозрачное. Сборка не прошла нотариальную проверку Apple. Возможны предупреждения при запуске.

```sh
shasum -a 256 BabelHack-0.9.0-macos-arm64.dmg
```

Перенесите приложение из DMG в Applications или распакуйте туда архив. Подпись ad hoc не удостоверяет издателя. Если доступ к звуку запрещён, откройте «Конфиденциальность и безопасность», разрешите запись системного аудио и перезапустите приложение.

## Linux

Нужны WebKitGTK 4.1, PulseAudio или pipewire-pulse и Secret Service. В Wayland положение окна зависит от оконного менеджера. Используйте обычный сеанс D-Bus и разблокируйте хранилище ключей. Пакеты собраны на Ubuntu 22.04. Выберите один способ установки. Для ARM64 замените `linux-x64` на `linux-arm64`.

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

Если нет FUSE, добавьте к команде запуска AppImage параметр `--appimage-extract-and-run`.

[Системный трей · AppIndicator](TRAY.md) · [Участие в разработке](CONTRIBUTING.md) · [Сообщить об ошибке](https://github.com/mr-lexus/babelhack/issues/new/choose)

---

**Русский** · [English](../en/PLATFORMS.md) · [Українська](../uk/PLATFORMS.md) · [Deutsch](../de/PLATFORMS.md) · [Français](../fr/PLATFORMS.md) · [Español](../es/PLATFORMS.md) · [Português](../pt/PLATFORMS.md) · [Italiano](../it/PLATFORMS.md) · [Nederlands](../nl/PLATFORMS.md) · [Polski](../pl/PLATFORMS.md) · [Română](../ro/PLATFORMS.md) · [日本語](../ja/PLATFORMS.md) · [한국어](../ko/PLATFORMS.md) · [中文](../zh/PLATFORMS.md)
