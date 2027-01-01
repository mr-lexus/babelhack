# Babel Hack · Napisy do filmów i rozmów

[Русский](../ru/README.md) · [English](../en/README.md) · [Українська](../uk/README.md) · [Deutsch](../de/README.md) · [Français](../fr/README.md) · [Español](../es/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [Nederlands](../nl/README.md) · **Polski** · [Română](../ro/README.md) · [日本語](../ja/README.md) · [한국어](../ko/README.md) · [中文](../zh/README.md)

Babel Hack rozpoznaje mowę w dźwięku systemowym i wyświetla tłumaczenie w osobnym oknie nad innymi aplikacjami.

**[Pobierz](https://github.com/mr-lexus/babelhack/releases/latest)** · [Próbka audio](https://mr-lexus.github.io/babelhack/pl.html) · [Instalacja · Windows, macOS, Linux](PLATFORMS.md) · [Bezpieczeństwo](SECURITY.md)

Rozpoznawanie mowy i tłumaczenie oferują wybór spośród 14 języków. Dostępne pary zależą od wybranych modeli.

Otwórz **Ustawienia → Język interfejsu** i wybierz jeden z 14 języków. Aplikacja pamięta ten wybór po ponownym uruchomieniu. Języki rozpoznawania i tłumaczenia pozostają bez zmian.

> Jeśli interfejs jest po rosyjsku · **Настройки → Язык интерфейса → Polski → Сохранить настройки**

## Pierwsze kroki

1. Zainstaluj wersję dla swojego systemu. Wybierz „Demo”, aby sprawdzić przykład bez kluczy API. Kliknij **Zakończ**, aby zamknąć demonstrację, nawet jeśli pojawiło się już ostatnie zdanie.
2. Otwórz **Ustawienia** i wybierz języki oraz urządzenie wyjściowe. Wybierz profil dla **Rozpoznawanie mowy** i drugi dla **Tłumaczenie tekstu**.
3. Kliknij **Zapisz ustawienia**, aby zapisać ustawienia. Zmiany języków rozpoznawania i tłumaczenia, modelu, urządzenia i zapisu historii obowiązują od następnej sesji.
4. Wróć do karty **Tłumaczenie na żywo**, włącz film i kliknij **Rozpocznij tłumaczenie**.
5. **Wstrzymaj** wstrzymuje przechwytywanie dźwięku. Odebrane już zdania mogą się jeszcze pojawić. Kliknij **Zakończ**, aby zakończyć sesję.

![Napisy do filmów i rozmów](../images/babelhack-demo.png)

## Połączenia

Wybierz szablon przez **+ Dodaj**. Dla usługi w chmurze otwórz **Opcje** i podaj pełny adres URL metody, model oraz własny klucz API (BYOK). Dla serwera bez uwierzytelniania wybierz **Bez klucza**. Sprawdź każdy profil przyciskiem **Sprawdź**. Usługa może naliczyć opłatę za test.

Aby uruchamiać lokalne modele z aplikacji, zainstaluj [Babel Hack Engines](PLATFORMS.md#babel-hack-engines). Dodaj **Whisper na komputerze** i **Tłumaczenie na komputerze**. Pobierz modele lub wybierz **Własny plik** (Whisper GGML dla mowy, GGUF dla tekstu). Na CPU napisy mogą się opóźniać. GPU wymaga zgodnej kompilacji.

Moduł rozpoznawania odbiera dźwięk. W trybie hybrydowym z lokalnym rozpoznawaniem tłumacz w chmurze otrzymuje tekst, kontekst i słownik. Sprawdź obu odbiorców. Klucz jest powiązany z profilem, adresem, protokołem i metodą uwierzytelniania. Lokalny serwer też może przesyłać dane dalej.

## Korzystanie z napisów

- Przycisk **Okno napisów** pokazuje lub ukrywa napisy. W systemie Windows i w X11 działa też Ctrl+Alt+T, a w macOS ⌘⌥T. W Wayland użyj przycisku.
- Przeciągnij górny pasek, aby przesunąć okno, lub prawy dolny róg, aby zmienić jego rozmiar. Przycisk **Wyśrodkuj okno** w ustawieniach przywraca początkowy rozmiar i wyśrodkowuje okno. W Wayland o położeniu decyduje kompozytor.
- W sekcji **Ustawienia** możesz dostosować czcionkę napisów, dodać terminy do słownika i wybrać modele. Domyślne modele to Deepgram `nova-3` i OpenAI `gpt-4.1-mini`.
- Przeszukuj oryginał i tłumaczenie. Eksportuj sesję do formatu TXT, Markdown lub JSON.
- Brak tekstu? Sprawdź wskaźnik dźwięku i głośność odtwarzacza. W ustawieniach sprawdź język mówcy i oba profile. Otwórz **Diagnostyka połączenia**, aby zobaczyć opóźnienie, kolejkę zdań i liczbę utraconych pakietów audio.

**Co słyszy Babel Hack?** Cały dźwięk wybranego wyjścia, łącznie z powiadomieniami. Nie można wydzielić jednej aplikacji. Mikrofon nie jest używany.

**Dlaczego tekst się zmienia?** Transkrypcja jest korygowana w trakcie mówienia. Opóźnienie zależy od długości wypowiedzi i sieci. Tłumaczenie może zawierać błędy.

**Czy aplikacja działa bez internetu?** Tak, jeśli zainstalujesz oba modele i lokalne silniki, a używane serwery będą działać bez chmury. Demo i historia działają również offline.

**Gdzie są przechowywane dane?** Aplikacja nie zapisuje dźwięku. Historia jest przechowywana lokalnie bez szyfrowania. Możesz wyłączyć jej zapis. Klucze są w Credential Manager, Keychain lub Secret Service.

[Zasobnik systemowy](TRAY.md) · [Forum · Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Zgłoś błąd](CONTRIBUTING.md)

## Rozwój aplikacji

- [Jak pomóc w rozwoju](CONTRIBUTING.md) · [Architektura](ARCHITECTURE.md) · [Tłumaczenie strumieniowe](LIVE_TRANSLATION.md)
- [Strona projektu](WEBSITE.md) · [Publikowanie wersji](RELEASING.md) · [GitHub Actions](https://github.com/mr-lexus/babelhack/actions/workflows/desktop.yml)

## Historia projektu

- [Historia zmian](CHANGELOG.md) · [0.9.0](releases/0.9.0.md) · [0.8.0](releases/0.8.0.md) · [0.7.0](releases/0.7.0.md)
- [Testy i audyty](AUDIT.md) · [Porównanie produktów](COMPETITORS.md) · [Archiwum synchronizacji](legacy/README.md)

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE) · [Babel Hack](../../README.md)
