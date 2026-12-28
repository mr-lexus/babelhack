# Historia audytów Babel Hack

[← Dokumentacja](README.md)

Wyniki dotyczą sprawdzonych kompilacji. Najnowsze testy znajdziesz w [GitHub Actions](https://github.com/mr-lexus/babelhack/actions). Bieżące działanie opisuje [architektura](ARCHITECTURE.md).

## Poprawki w wersji 0.8.0

- Błąd odczytu profilu blokuje zapis nawet przy przesuwaniu okna. Nowy profil powstaje tylko wtedy, gdy brakuje pliku.
- Po trwałym błędzie rozpoznawania aplikacja zwalnia urządzenie audio. Po zerwaniu połączenia tekst bez tłumaczenia pozostaje za wcześniejszymi zdaniami, a ostrzeżenie jest nadal widoczne.
- Usunięcie ostatniej sesji czyści oba okna. Wyszukiwanie obejmuje archiwum. Nowa wypowiedź aktualizuje jedno podsumowanie bez ponownego odczytu katalogu.
- Zasobnik systemowy i oba okna pokazują zakończenie demonstracji. Playwright używa portu 1422, a Vite i Tauri portu 1430.

### Windows x64 · 20 grudnia 2026 r.

Udało się skompilować interfejs WWW i wersję debugową aplikacji. Powiodło się 41 testów Rust, 32 testy Playwright (Chromium, WebKit, axe) oraz kontrole Clippy, rustfmt i Prettier. Na osobnym profilu ręcznie sprawdzono oba okna, sterowanie demonstracją, wyszukiwanie, anulowanie usuwania i wyjście.

Pominięto siedem testów integracyjnych. Nie sprawdzono pełnych scenariuszy WebView2 CDP i zasobnika, rzeczywistego usunięcia ostatniego wpisu w aplikacji, instalatorów, macOS ani Linuksa.

## Zależności

W wersji 0.7.0 i podczas kolejnej kontroli `npm audit` nie wykazał problemów. OSV za każdym razem sprawdził 609 pakietów z rejestru. Liczba powiadomień o zakończeniu wsparcia wzrosła z sześciu (`proc-macro-error`, `unic-*` (5)) do dziesięciu (doszły `chrono`, `zbus_names`, `zvariant`, `zvariant_derive`). [Skrypt](../../scripts/audit-rust-dependencies.py) pomija lokalną wersję [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md) z poprawką [RUSTSEC-2024-0429](https://rustsec.org/advisories/RUSTSEC-2024-0429.html).

Po zmianie Cargo.lock w systemie Windows uruchom `cargo tree --locked --manifest-path src-tauri/Cargo.toml -p cpal --depth 1`. Z `cpal 0.18.1` działały razem `windows` i `windows-core` w wersji 0.62.2. Połączenie z `windows-core` 0.61.2 powodowało błędy E0277 i E0599.

## Wersja 0.2 · 3 października 2026 r.

Ograniczona kolejka FIFO zachowywała ostateczne wypowiedzi wraz z powtórzeniami. Sesja miała osiem sekund na zakończenie. W razie błędu tłumaczenia pozostawał oryginał. Klucze przenoszono osobno. Aktualizacja rustls z 0.23.43 do 0.23.45 rozwiązała problem [RUSTSEC-2026-0285](https://rustsec.org/advisories/RUSTSEC-2026-0285.html).

Zaliczono 29 testów Rust, trzy osobne testy integracyjne i siedem testów Playwright. Zbudowano EXE i NSIS dla Windows x64. Krótka próbka syntetyczna potwierdziła jedynie połączenie z API. Raport uwzględniał też [RUSTSEC-2024-0370](https://rustsec.org/advisories/RUSTSEC-2024-0370.html) i [RUSTSEC-2025-0100](https://rustsec.org/advisories/RUSTSEC-2025-0100.html).

[OpenAI](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-5.2) · [Deepgram](https://developers.deepgram.com/reference/speech-to-text/listen-streaming) · [CloseStream](https://developers.deepgram.com/docs/close-stream) · [KeepAlive](https://developers.deepgram.com/docs/audio-keep-alive)

[Pełny raport po rosyjsku](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/AUDIT.md)

---

[Русский](../ru/AUDIT.md) · [English](../en/AUDIT.md) · [Українська](../uk/AUDIT.md) · [Deutsch](../de/AUDIT.md) · [Français](../fr/AUDIT.md) · [Español](../es/AUDIT.md) · [Português](../pt/AUDIT.md) · [Italiano](../it/AUDIT.md) · [Nederlands](../nl/AUDIT.md) · **Polski** · [Română](../ro/AUDIT.md) · [日本語](../ja/AUDIT.md) · [한국어](../ko/AUDIT.md) · [中文](../zh/AUDIT.md)
