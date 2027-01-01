# Bezpieczeństwo · Babel Hack

[← Dokumentacja](README.md)

**[Zgłoś lukę prywatnie](https://github.com/mr-lexus/babelhack/security/advisories/new)**

Podaj wersję, kroki odtworzenia i możliwe skutki. Jeśli formularz jest niedostępny, poproś w [Issues](https://github.com/mr-lexus/babelhack/issues/new/choose) o prywatny kanał bez ujawniania szczegółów. Nie publikuj kluczy, profili ani rozmów. Poprawki trafiają do kolejnych wydań bieżącej serii 0.x.

## Co słyszy Babel Hack?

Cały dźwięk wybranego wyjścia, łącznie z powiadomieniami. Nie można wydzielić jednej aplikacji. Mikrofon nie jest używany.

Moduł rozpoznawania odbiera dźwięk. W trybie hybrydowym z lokalnym rozpoznawaniem tłumacz w chmurze otrzymuje tekst, kontekst i słownik. Sprawdź obu odbiorców. Klucz jest powiązany z profilem, adresem, protokołem i metodą uwierzytelniania. Lokalny serwer też może przesyłać dane dalej.

## Gdzie są przechowywane dane?

Aplikacja nie zapisuje dźwięku. Historia jest przechowywana lokalnie bez szyfrowania. Możesz wyłączyć jej zapis. Klucze są w Credential Manager, Keychain lub Secret Service. Historia jest domyślnie włączona.

Demo EN → RU nie wywołuje API ani nie zapisuje historii. Podczas tłumaczenia przetwarzanie danych zależy od kont u dostawców. Aby wyłączyć historię, przed rozpoczęciem odznacz **Zapisuj historię na komputerze**. Kliknij **Zapisz ustawienia**, aby zapisać ustawienia. Usunięcie sesji pozostawia wyeksportowane pliki.

## Profil i aktualizacje

Przed aktualizacją zamknij aplikację z zasobnika. Nie uruchamiaj dwóch wersji z tym samym profilem. Zachowano ścieżki i przestrzeń nazw kluczy Interview Translator. Aby zmienić katalog, podaj ścieżkę bezwzględną w `BABELHACK_DATA_DIR` lub starszej zmiennej `INTERVIEW_TRANSLATOR_DATA_DIR`. Magazyn kluczy pozostaje bez zmian.

| System operacyjny | `config.json` · `sessions/` · `app.log` · `models/` |
| --- | --- |
| Windows | `%APPDATA%\interview-translator` |
| macOS | `~/Library/Application Support/interview-translator` |
| Linux | `$XDG_CONFIG_HOME/interview-translator` / `~/.config/interview-translator` |

[Instalacja · SHA256SUMS.txt](PLATFORMS.md) · [Zasobnik systemowy](TRAY.md)

## Sprawdzanie zależności

`npm audit` · [audit-rust-dependencies.py](../../scripts/audit-rust-dependencies.py) · [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md) · [Testy i audyty](AUDIT.md)

---

[Русский](../ru/SECURITY.md) · [English](../en/SECURITY.md) · [Українська](../uk/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [Français](../fr/SECURITY.md) · [Español](../es/SECURITY.md) · [Português](../pt/SECURITY.md) · [Italiano](../it/SECURITY.md) · [Nederlands](../nl/SECURITY.md) · **Polski** · [Română](../ro/SECURITY.md) · [日本語](../ja/SECURITY.md) · [한국어](../ko/SECURITY.md) · [中文](../zh/SECURITY.md)
