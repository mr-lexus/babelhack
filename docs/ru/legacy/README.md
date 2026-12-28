# Архив Interview Translator

[← Документация](../README.md)

Здесь описан ранний прототип для Windows. Текущая реализация разобрана в [архитектуре Babel Hack](../ARCHITECTURE.md).

## Куда пропадали субтитры

Через WASAPI в Deepgram поступал монофонический звук с частотой 16 кГц. Планировщик отдавал приоритет последней версии текста. Фрагменты перевода OpenAI через Rust и Tauri поступали в окно субтитров React.

Новая версия текста могла стереть черновик до прихода `Done`. При потере событий оставался старый текст. Переподключение сбрасывало аудиобуфер. Строки обрезались до 300 символов.

## Семь пунктов плана и результаты по отчёту

1. Нумеровать пакеты `Delta` через `seq` и сверять их число с `Done`. Предупреждения помогали замечать пропуски.
2. Выделить 30 секунд на открытие потока OpenAI и 10 секунд на ожидание следующего фрагмента.
3. Пропускать одинаковый текст черновиков в `current`, сохраняя финальные исправления.
4. Плавно скрывать предыдущую версию за 200 мс.
5. Группировать токены до 50 символов или переноса строки. Отправлять остаток при завершении или тайм-ауте.
6. Подавать сигнал остановки. План предусматривал пять секунд ожидания. Прототип давал задачам лишь 100 мс до отмены.
7. Вызывать `get_overlay_state` каждые пять секунд. Заглушка возвращала `None` и не могла восстановить текст.

По отчёту требовали доработки согласованная остановка, восстановление состояния и нагрузочные тесты. Сейчас Babel Hack получает снимки состояния с номером версии через [`get_session_state`](../../../src/session-store.ts).

## Оригиналы с кодом на русском

[Анализ](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/ANALYSIS.md) · [План реализации](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_PLAN.md) · [Отчёт о выполнении](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_COMPLETED.md)

---

**Русский** · [English](../../en/legacy/README.md) · [Українська](../../uk/legacy/README.md) · [Deutsch](../../de/legacy/README.md) · [Français](../../fr/legacy/README.md) · [Español](../../es/legacy/README.md) · [Português](../../pt/legacy/README.md) · [Italiano](../../it/legacy/README.md) · [Nederlands](../../nl/legacy/README.md) · [Polski](../../pl/legacy/README.md) · [Română](../../ro/legacy/README.md) · [日本語](../../ja/legacy/README.md) · [한국어](../../ko/legacy/README.md) · [中文](../../zh/legacy/README.md)
