# Архів Interview Translator

[← Документація](../README.md)

Тут описано ранній прототип для Windows. Поточну реалізацію пояснено в [архітектурі Babel Hack](../ARCHITECTURE.md).

## Чому зникали субтитри

Через WASAPI до Deepgram надходив монофонічний звук із частотою 16 кГц. Планувальник надавав перевагу останній версії тексту. Фрагменти перекладу OpenAI через Rust і Tauri надходили до вікна субтитрів React.

Нова версія могла стерти чернетку до отримання `Done`. Після втрати подій залишався застарілий текст. Повторне з’єднання очищало аудіобуфер. Рядки обрізалися до 300 символів.

## Сім пунктів плану та результати за звітом

1. Нумерувати пакети `Delta` за допомогою `seq` і звіряти їх кількість із `Done`. Попередження допомагали виявити пропуски.
2. Виділити 30 секунд на відкриття потоку OpenAI і 10 секунд на очікування наступного фрагмента.
3. Пропускати однаковий текст чернеток у `current`, зберігаючи остаточні виправлення.
4. Плавно приховувати попередню версію за 200 мс.
5. Групувати токени до 50 символів або переносу рядка. Надсилати залишок після завершення або спливу часу очікування.
6. Сигналізувати про зупинку. План передбачав п’ять секунд очікування. Прототип давав завданням лише 100 мс до скасування.
7. Викликати `get_overlay_state` кожні п’ять секунд. Заглушка повертала `None` і не могла відновити текст.

За звітом залишалися незавершеними узгоджена зупинка, відновлення стану та навантажувальні тести. Зараз Babel Hack отримує знімки стану з номером версії через [`get_session_state`](../../../src/session-store.ts).

## Оригінали з кодом російською

[Аналіз](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/ANALYSIS.md) · [План реалізації](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_PLAN.md) · [Звіт про виконання](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_COMPLETED.md)

---

[Русский](../../ru/legacy/README.md) · [English](../../en/legacy/README.md) · **Українська** · [Deutsch](../../de/legacy/README.md) · [Français](../../fr/legacy/README.md) · [Español](../../es/legacy/README.md) · [Português](../../pt/legacy/README.md) · [Italiano](../../it/legacy/README.md) · [Nederlands](../../nl/legacy/README.md) · [Polski](../../pl/legacy/README.md) · [Română](../../ro/legacy/README.md) · [日本語](../../ja/legacy/README.md) · [한국어](../../ko/legacy/README.md) · [中文](../../zh/legacy/README.md)
