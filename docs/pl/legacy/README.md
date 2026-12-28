# Archiwum Interview Translator

[← Dokumentacja](../README.md)

Te notatki dotyczą dawnego prototypu dla Windows. Obecną implementację opisuje [architektura Babel Hack](../ARCHITECTURE.md).

## Dlaczego napisy mogły znikać

WASAPI dostarczało do Deepgram dźwięk mono o częstotliwości 16 kHz. Harmonogram nadawał pierwszeństwo ostatniej wersji tekstu. Fragmenty tłumaczenia OpenAI trafiały przez Rust i Tauri do nakładki React.

Nowa wersja mogła skasować szkic przed nadejściem `Done`. Utrata zdarzeń pozostawiała stary tekst. Ponowne połączenie opróżniało bufor audio. Wiersze przycinano do 300 znaków.

## Siedem planowanych zmian i wyniki według raportu

1. Numerować partie `Delta` przy użyciu `seq` i sprawdzać ich liczbę po otrzymaniu `Done`. Ostrzeżenia pomagały wykrywać braki.
2. Przewidzieć 30 sekund na otwarcie strumienia OpenAI i 10 sekund między fragmentami.
3. Pomijać identyczne szkice w `current` i zachowywać ostateczne poprawki.
4. Wygaszać poprzednią wersję przez 200 ms.
5. Grupować tokeny do 50 znaków lub końca wiersza. Wysyłać resztę po zakończeniu albo upływie limitu czasu.
6. Sygnalizować zatrzymanie. Plan przewidywał pięć sekund oczekiwania. Prototyp anulował zadania już po 100 ms.
7. Wywoływać `get_overlay_state` co pięć sekund. Funkcja zastępcza zwracała `None` i nie mogła przywrócić tekstu.

Według raportu do ukończenia pozostały skoordynowane zatrzymanie, odzyskiwanie stanu i testy obciążeniowe. Obecnie Babel Hack pobiera migawki stanu z numerem wersji przez [`get_session_state`](../../../src/session-store.ts).

## Rosyjskie oryginały z kodem

[Analiza](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/ANALYSIS.md) · [Plan wdrożenia](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_PLAN.md) · [Raport z realizacji](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_COMPLETED.md)

---

[Русский](../../ru/legacy/README.md) · [English](../../en/legacy/README.md) · [Українська](../../uk/legacy/README.md) · [Deutsch](../../de/legacy/README.md) · [Français](../../fr/legacy/README.md) · [Español](../../es/legacy/README.md) · [Português](../../pt/legacy/README.md) · [Italiano](../../it/legacy/README.md) · [Nederlands](../../nl/legacy/README.md) · **Polski** · [Română](../../ro/legacy/README.md) · [日本語](../../ja/legacy/README.md) · [한국어](../../ko/legacy/README.md) · [中文](../../zh/legacy/README.md)
