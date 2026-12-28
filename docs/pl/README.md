# Babel Hack · Napisy do filmów i rozmów

[Русский](../ru/README.md) · [English](../en/README.md) · [Українська](../uk/README.md) · [Deutsch](../de/README.md) · [Français](../fr/README.md) · [Español](../es/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [Nederlands](../nl/README.md) · **Polski** · [Română](../ro/README.md) · [日本語](../ja/README.md) · [한국어](../ko/README.md) · [中文](../zh/README.md)

Babel Hack rozpoznaje mowę w dźwięku systemowym i wyświetla tłumaczenie w osobnym oknie nad innymi aplikacjami.

**[Pobierz](https://github.com/mr-lexus/babelhack/releases/latest)** · [Próbka audio](https://mr-lexus.github.io/babelhack/pl.html) · [Instalacja · Windows, macOS, Linux](PLATFORMS.md) · [Bezpieczeństwo](SECURITY.md)

W ustawieniach jest 14 języków. Rozpoznawanie zależy od modelu Deepgram. Interfejs aplikacji jest obecnie w języku rosyjskim. Tłumaczenie na żywo wymaga własnych kluczy API Deepgram i OpenAI. Każda usługa nalicza opłaty osobno. Abonament ChatGPT nie pokrywa kosztów API.

## Pierwsze kroki

1. Zainstaluj wersję dla swojego systemu. Wybierz „Демо”, aby sprawdzić przykład bez kluczy API. Kliknij **Завершить**, aby zamknąć demonstrację, nawet jeśli pojawiło się już ostatnie zdanie.
2. W sekcji „Настройки” dodaj klucze Deepgram i OpenAI. Wybierz języki i urządzenie odtwarzające.
3. Kliknij **Сохранить настройки**, aby zapisać ustawienia. Zmiany języka, modelu, urządzenia i zapisu historii obowiązują od następnej sesji.
4. Wróć do karty **Живой перевод**, włącz film i kliknij **Начать перевод**.
5. **Пауза** wstrzymuje przechwytywanie dźwięku. Odebrane już zdania mogą się jeszcze pojawić. Kliknij **Завершить**, aby zakończyć sesję.

![Napisy do filmów i rozmów](../images/babelhack-demo.png)

## Korzystanie z napisów

- Przycisk **Окно субтитров** pokazuje lub ukrywa napisy. W systemie Windows i w X11 działa też Ctrl+Alt+T, a w macOS ⌘⌥T. W Wayland użyj przycisku.
- Przeciągnij górny pasek, aby przesunąć okno, lub prawy dolny róg, aby zmienić jego rozmiar. Przycisk **Вернуть окно в центр** w ustawieniach przywraca początkowy rozmiar i wyśrodkowuje okno. W Wayland o położeniu decyduje kompozytor.
- W sekcji **Настройки** możesz dostosować czcionkę napisów, dodać terminy do słownika i wybrać modele. Domyślne modele to Deepgram `nova-3` i OpenAI `gpt-4.1-mini`.
- Przeszukuj oryginał i tłumaczenie. Eksportuj sesję do formatu TXT, Markdown lub JSON.
- Brak tekstu? Sprawdź wskaźnik dźwięku i głośność odtwarzacza. W ustawieniach sprawdź język mówcy i klucze API. Otwórz **Диагностика подключения**, aby zobaczyć opóźnienie, kolejkę zdań i liczbę utraconych pakietów audio.

**Co słyszy Babel Hack?** Cały dźwięk wybranego wyjścia, łącznie z powiadomieniami. Nie można wydzielić jednej aplikacji. Mikrofon nie jest używany.

**Dlaczego tekst się zmienia?** Transkrypcja jest korygowana w trakcie mówienia. Opóźnienie zależy od długości wypowiedzi i sieci. Tłumaczenie może zawierać błędy.

**Czy aplikacja działa bez internetu?** Tłumaczenie na żywo wymaga połączenia z Deepgram i OpenAI. Demo i zapisana historia działają offline.

**Gdzie są przechowywane dane?** Aplikacja nie zapisuje dźwięku. Historia jest przechowywana lokalnie bez szyfrowania. Możesz wyłączyć jej zapis. Klucze są w Credential Manager, Keychain lub Secret Service.

[Zasobnik systemowy](TRAY.md) · [Forum · Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Zgłoś błąd](CONTRIBUTING.md)

## Rozwój aplikacji

- [Jak pomóc w rozwoju](CONTRIBUTING.md) · [Architektura](ARCHITECTURE.md) · [Tłumaczenie strumieniowe](LIVE_TRANSLATION.md)
- [Strona projektu](WEBSITE.md) · [Publikowanie wersji](RELEASING.md) · [GitHub Actions](https://github.com/mr-lexus/babelhack/actions/workflows/desktop.yml)

## Historia projektu

- [Historia zmian](CHANGELOG.md) · [0.8.0](releases/0.8.0.md) · [0.7.0](releases/0.7.0.md)
- [Testy i audyty](AUDIT.md) · [Porównanie produktów](COMPETITORS.md) · [Archiwum synchronizacji](legacy/README.md)

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE) · [Babel Hack](../../README.md)
