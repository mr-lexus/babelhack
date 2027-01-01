# Instalacja · Wymagania systemowe

[← Dokumentacja](README.md)

**[Pobierz · GitHub Releases](https://github.com/mr-lexus/babelhack/releases/latest)** · [Profil i aktualizacje](SECURITY.md)

Pobierz jeden pakiet i `SHA256SUMS.txt` z tego samego wydania. Przed uruchomieniem porównaj sumę kontrolną z wierszem dla tej nazwy pliku. Przykłady dotyczą wersji 0.9.0. W razie różnicy nie uruchamiaj pliku.

| System operacyjny | Pobierz | Pobieranie dźwięku |
| --- | --- | --- |
| Windows 10/11 x64 | `BabelHack-0.9.0-windows-x64-setup.exe`<br>`BabelHack-0.9.0-windows-x64.exe` | WASAPI loopback |
| macOS 14.6+ Apple Silicon | `BabelHack-0.9.0-macos-arm64.dmg`<br>`BabelHack-0.9.0-macos-arm64.app.zip` | CoreAudio Process Tap |
| macOS 14.6+ Intel | `BabelHack-0.9.0-macos-x64.dmg`<br>`BabelHack-0.9.0-macos-x64.app.zip` | CoreAudio Process Tap |
| Linux x64 | `BabelHack-0.9.0-linux-x64.deb`<br>`BabelHack-0.9.0-linux-x64.rpm`<br>`BabelHack-0.9.0-linux-x64.AppImage` | PulseAudio / PipeWire |
| Linux ARM64 | `BabelHack-0.9.0-linux-arm64.deb`<br>`BabelHack-0.9.0-linux-arm64.rpm`<br>`BabelHack-0.9.0-linux-arm64.AppImage` | PulseAudio / PipeWire |

## Babel Hack Engines

Aby uruchamiać Whisper i llama.cpp z aplikacji, pobierz osobne archiwum dla swojego systemu i procesora. Usługi w chmurze i samodzielnie uruchamiane serwery go nie wymagają.

| System operacyjny | Pobierz |
| --- | --- |
| Windows 10/11 x64 | `BabelHack-0.9.0-windows-x64-engines.zip` |
| macOS 14.6+ Apple Silicon | `BabelHack-0.9.0-macos-arm64-engines.zip` |
| macOS 14.6+ Intel | `BabelHack-0.9.0-macos-x64-engines.zip` |
| Linux x64 | `BabelHack-0.9.0-linux-x64-engines.zip` |
| Linux ARM64 | `BabelHack-0.9.0-linux-arm64-engines.zip` |

Sprawdź sumę SHA-256 archiwum. Wypakuj folder `engines` z bibliotekami i licencjami do wskazanej lokalizacji. Osobno pobierz lub zaimportuj modele. W ustawieniach wybierz CPU. W systemach macOS i Linux zachowaj uprawnienia do wykonywania plików.

- Windows · `engines` (obok pliku wykonywalnego)
- macOS · `~/Library/Application Support/BabelHack/engines`
- Linux · `~/.local/share/BabelHack/engines` (`$XDG_DATA_HOME/BabelHack/engines`)

[Babel Hack Engines](../../engines/README.md) · [Whisper GGML](https://huggingface.co/ggerganov/whisper.cpp) · [llama.cpp GGUF](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF)

## Windows

Wymagany jest WebView2 Runtime. Brak podpisu Authenticode. Windows może ostrzec o nieznanym wydawcy.

```powershell
Get-FileHash .\BabelHack-0.9.0-windows-x64-setup.exe -Algorithm SHA256
```

Uruchom instalator lub samodzielny plik EXE. Oba korzystają z tego samego profilu systemowego. Instalacja WebView2 może wymagać internetu.

## macOS

Zezwól na przechwytywanie dźwięku systemowego. Okno jest nieprzezroczyste. Ta wersja nie ma poświadczenia Apple. Przy uruchomieniu może pojawić się ostrzeżenie.

```sh
shasum -a 256 BabelHack-0.9.0-macos-arm64.dmg
```

Przeciągnij aplikację z DMG do folderu Aplikacje lub rozpakuj tam archiwum. Podpis ad hoc nie potwierdza tożsamości wydawcy. Jeśli odmówiono dostępu, w sekcji Prywatność i ochrona zezwól na nagrywanie dźwięku systemowego i ponownie uruchom aplikację.

## Linux

Wymagane są WebKitGTK 4.1, PulseAudio lub pipewire-pulse oraz Secret Service. W Wayland położeniem okna steruje kompozytor. Użyj sesji D-Bus użytkownika i odblokuj magazyn kluczy. Pakiety zbudowano na Ubuntu 22.04. Wybierz jedną metodę instalacji. Dla ARM64 zastąp `linux-x64` przez `linux-arm64`.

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

Jeśli brakuje FUSE, uruchom AppImage z opcją `--appimage-extract-and-run`.

[Zasobnik systemowy · AppIndicator](TRAY.md) · [Jak pomóc w rozwoju](CONTRIBUTING.md) · [Zgłoś błąd](https://github.com/mr-lexus/babelhack/issues/new/choose)

---

[Русский](../ru/PLATFORMS.md) · [English](../en/PLATFORMS.md) · [Українська](../uk/PLATFORMS.md) · [Deutsch](../de/PLATFORMS.md) · [Français](../fr/PLATFORMS.md) · [Español](../es/PLATFORMS.md) · [Português](../pt/PLATFORMS.md) · [Italiano](../it/PLATFORMS.md) · [Nederlands](../nl/PLATFORMS.md) · **Polski** · [Română](../ro/PLATFORMS.md) · [日本語](../ja/PLATFORMS.md) · [한국어](../ko/PLATFORMS.md) · [中文](../zh/PLATFORMS.md)
