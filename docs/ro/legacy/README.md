# Arhiva Interview Translator

[← Documentație](../README.md)

Aceste note descriu vechiul prototip pentru Windows. [Arhitectura Babel Hack](../ARCHITECTURE.md) explică implementarea actuală.

## De ce puteau dispărea subtitrările

WASAPI trimitea către Deepgram sunet mono la 16 kHz. Planificatorul acorda prioritate ultimei revizuiri. Fragmentele traduse de OpenAI ajungeau prin Rust și Tauri la fereastra suprapusă din React.

O revizuire putea șterge schița înainte de `Done`. Evenimentele pierdute lăsau textul vechi pe ecran. Reconectarea golea memoria tampon audio. Liniile erau trunchiate la 300 de caractere.

## Șapte modificări planificate și rezultatele consemnate

1. Numerotarea loturilor `Delta` cu `seq` și verificarea numărului lor la primirea `Done`. Avertismentele semnalau eventualele lipsuri.
2. Alocarea a 30 de secunde pentru deschiderea fluxului OpenAI și a 10 secunde între fragmente.
3. Omiterea schițelor identice din `current` și păstrarea corecțiilor finale.
4. Estomparea revizuirii anterioare în 200 ms.
5. Gruparea tokenurilor până la 50 de caractere sau la sfârșitul liniei. Trimiterea restului la final sau la expirarea timpului.
6. Semnalarea opririi. Planul prevedea cinci secunde de așteptare. Prototipul anula sarcinile după doar 100 ms.
7. Apelarea `get_overlay_state` la fiecare cinci secunde. Funcția provizorie returna `None` și nu putea recupera textul.

Conform raportului, oprirea coordonată, recuperarea stării și testele de încărcare rămâneau de finalizat. Acum Babel Hack citește instantanee ale stării cu număr de versiune prin [`get_session_state`](../../../src/session-store.ts).

## Originale în rusă cu cod

[Analiză](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/ANALYSIS.md) · [Plan de implementare](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_PLAN.md) · [Raport de progres](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_COMPLETED.md)

---

[Русский](../../ru/legacy/README.md) · [English](../../en/legacy/README.md) · [Українська](../../uk/legacy/README.md) · [Deutsch](../../de/legacy/README.md) · [Français](../../fr/legacy/README.md) · [Español](../../es/legacy/README.md) · [Português](../../pt/legacy/README.md) · [Italiano](../../it/legacy/README.md) · [Nederlands](../../nl/legacy/README.md) · [Polski](../../pl/legacy/README.md) · **Română** · [日本語](../../ja/legacy/README.md) · [한국어](../../ko/legacy/README.md) · [中文](../../zh/legacy/README.md)
