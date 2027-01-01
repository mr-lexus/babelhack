# Встановлення · Системні вимоги

[← Документація](README.md)

**[Завантажити · GitHub Releases](https://github.com/mr-lexus/babelhack/releases/latest)** · [Профіль і оновлення](SECURITY.md)

Завантажте один пакет і `SHA256SUMS.txt` з одного випуску. Перед запуском звірте хеш із рядком для цього файлу. Приклади наведено для 0.9.0. Якщо значення різні, не запускайте файл.

| Операційна система | Завантажити | Захоплення звуку |
| --- | --- | --- |
| Windows 10/11 x64 | `BabelHack-0.9.0-windows-x64-setup.exe`<br>`BabelHack-0.9.0-windows-x64.exe` | WASAPI loopback |
| macOS 14.6+ Apple Silicon | `BabelHack-0.9.0-macos-arm64.dmg`<br>`BabelHack-0.9.0-macos-arm64.app.zip` | CoreAudio Process Tap |
| macOS 14.6+ Intel | `BabelHack-0.9.0-macos-x64.dmg`<br>`BabelHack-0.9.0-macos-x64.app.zip` | CoreAudio Process Tap |
| Linux x64 | `BabelHack-0.9.0-linux-x64.deb`<br>`BabelHack-0.9.0-linux-x64.rpm`<br>`BabelHack-0.9.0-linux-x64.AppImage` | PulseAudio / PipeWire |
| Linux ARM64 | `BabelHack-0.9.0-linux-arm64.deb`<br>`BabelHack-0.9.0-linux-arm64.rpm`<br>`BabelHack-0.9.0-linux-arm64.AppImage` | PulseAudio / PipeWire |

## Babel Hack Engines

Для запуску Whisper і llama.cpp з програми завантажте окремий архів для своєї системи й процесора. Хмарним сервісам і самостійно запущеним серверам він не потрібний.

| Операційна система | Завантажити |
| --- | --- |
| Windows 10/11 x64 | `BabelHack-0.9.0-windows-x64-engines.zip` |
| macOS 14.6+ Apple Silicon | `BabelHack-0.9.0-macos-arm64-engines.zip` |
| macOS 14.6+ Intel | `BabelHack-0.9.0-macos-x64-engines.zip` |
| Linux x64 | `BabelHack-0.9.0-linux-x64-engines.zip` |
| Linux ARM64 | `BabelHack-0.9.0-linux-arm64-engines.zip` |

Звірте контрольну суму SHA-256 архіву. Розпакуйте папку `engines` із бібліотеками й ліцензіями за вказаним шляхом. Моделі завантажте або імпортуйте окремо. У налаштуваннях виберіть CPU. У macOS і Linux збережіть права на виконання файлів.

- Windows · `engines` (поруч із виконуваним файлом)
- macOS · `~/Library/Application Support/BabelHack/engines`
- Linux · `~/.local/share/BabelHack/engines` (`$XDG_DATA_HOME/BabelHack/engines`)

[Babel Hack Engines](../../engines/README.md) · [Whisper GGML](https://huggingface.co/ggerganov/whisper.cpp) · [llama.cpp GGUF](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF)

## Windows

Потрібен WebView2 Runtime. Збірка без підпису Authenticode. Windows може попередити про невідомого видавця.

```powershell
Get-FileHash .\BabelHack-0.9.0-windows-x64-setup.exe -Algorithm SHA256
```

Запустіть інсталятор або окремий EXE. Обидва використовують один профіль системи. Для встановлення WebView2 може знадобитися інтернет.

## macOS

Дозвольте захоплення системного звуку. Вікно субтитрів непрозоре. Збірка не пройшла нотаризацію Apple. Можливе попередження під час запуску.

```sh
shasum -a 256 BabelHack-0.9.0-macos-arm64.dmg
```

Перетягніть програму з DMG у Applications або розпакуйте туди архів. Підпис ad hoc не підтверджує видавця. Якщо немає доступу до звуку, у розділі «Приватність і безпека» дозвольте запис системного аудіо й перезапустіть програму.

## Linux

Потрібні WebKitGTK 4.1, PulseAudio або pipewire-pulse та Secret Service. У Wayland положення вікна залежить від композитора. Використовуйте звичайний сеанс D-Bus і розблокуйте сховище ключів. Пакети зібрано на Ubuntu 22.04. Виберіть один спосіб установлення. Для ARM64 замініть `linux-x64` на `linux-arm64`.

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

Якщо FUSE відсутній, додайте до команди запуску AppImage параметр `--appimage-extract-and-run`.

[Системний трей · AppIndicator](TRAY.md) · [Участь у розробці](CONTRIBUTING.md) · [Повідомити про помилку](https://github.com/mr-lexus/babelhack/issues/new/choose)

---

[Русский](../ru/PLATFORMS.md) · [English](../en/PLATFORMS.md) · **Українська** · [Deutsch](../de/PLATFORMS.md) · [Français](../fr/PLATFORMS.md) · [Español](../es/PLATFORMS.md) · [Português](../pt/PLATFORMS.md) · [Italiano](../it/PLATFORMS.md) · [Nederlands](../nl/PLATFORMS.md) · [Polski](../pl/PLATFORMS.md) · [Română](../ro/PLATFORMS.md) · [日本語](../ja/PLATFORMS.md) · [한국어](../ko/PLATFORMS.md) · [中文](../zh/PLATFORMS.md)
