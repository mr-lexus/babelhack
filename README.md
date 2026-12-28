<p align="center"><img src="public/brand/app-icon.svg" width="72" alt=""></p>

<h1 align="center">Babel Hack</h1>
<p align="center">Субтитры с переводом для видео и звонков<br>Live translated subtitles for Windows, macOS and Linux</p>

[Русский](docs/ru/README.md) · [English](docs/en/README.md) · [Українська](docs/uk/README.md) · [Deutsch](docs/de/README.md) · [Français](docs/fr/README.md) · [Español](docs/es/README.md) · [Português](docs/pt/README.md) · [Italiano](docs/it/README.md) · [Nederlands](docs/nl/README.md) · [Polski](docs/pl/README.md) · [Română](docs/ro/README.md) · [日本語](docs/ja/README.md) · [한국어](docs/ko/README.md) · [中文](docs/zh/README.md)

**[Скачать · Download](https://github.com/mr-lexus/babelhack/releases/latest)** &nbsp;·&nbsp; [Аудиодемо · Try the demo](https://mr-lexus.github.io/babelhack/) &nbsp;·&nbsp; [Установка · Install](docs/PLATFORMS.md) &nbsp;·&nbsp; [Документация · Docs](docs/README.md)

Babel Hack переводит речь, которую вы слышите в наушниках или колонках. Оригинал и перевод видны поверх звонка, видео или лекции. Приложение получает весь звук выбранного выхода, включая уведомления. Микрофон не используется.

![Babel Hack — окно перевода и субтитры · Live session and subtitles](docs/images/babelhack-demo.png)

## Первый запуск

1. Скачайте [сборку для своей системы](docs/ru/PLATFORMS.md), сверьте контрольную сумму с `SHA256SUMS.txt` и установите приложение.
2. Нажмите **Демо**. Встроенный пример EN → RU работает без ключей, захвата звука и записи в историю. После примера нажмите **Завершить**, даже если на экране уже появилось «Демо завершено».
3. Откройте **Настройки**. Добавьте ключи Deepgram и OpenAI, выберите языки и устройство воспроизведения. Нажмите **Сохранить настройки**.
4. Вернитесь на вкладку **Живой перевод**, включите видео и нажмите **Начать перевод**.
5. Кнопка **Окно субтитров** скрывает и показывает субтитры. В Windows и X11 также работает Ctrl+Alt+T, в macOS — ⌘⌥T. В Wayland используйте кнопку.
6. Нажмите **Завершить**. В истории можно найти сохранённый разговор и экспортировать текст в TXT, Markdown или JSON.

**Перед первым переводом** учтите, что Deepgram получает звук, а OpenAI получает текст, контекст и словарь. Оба API оплачиваются отдельно. Подписка ChatGPT не покрывает эти расходы. История по умолчанию сохраняется локально без шифрования. Её можно отключить в настройках.

> **English** · [Get started](docs/en/README.md) with the key-free demo. Live translation sends system audio to Deepgram and text to OpenAI using your own paid API keys. The desktop interface is in Russian. The guides include the exact button labels.

## Документация

В настройках доступны 14 языков речи и перевода. Распознавание зависит от модели Deepgram. Выберите язык руководства вверху страницы или откройте [общий указатель](docs/README.md).

| Задача | Куда перейти |
| --- | --- |
| Установить или обновить | [Windows, macOS и Linux](docs/ru/PLATFORMS.md) · [Что изменилось](docs/ru/CHANGELOG.md) |
| Настроить перевод | [Первые шаги](docs/ru/README.md) · [Системный трей](docs/ru/TRAY.md) · [Данные и ключи](docs/ru/SECURITY.md) |
| Изучить код | [Архитектура](docs/ru/ARCHITECTURE.md) · [Потоковый перевод](docs/ru/LIVE_TRANSLATION.md) · [Аудит](docs/ru/AUDIT.md) |
| Участвовать в проекте | [Сборка и тесты](docs/ru/CONTRIBUTING.md) · [Сайт](docs/ru/WEBSITE.md) · [Выпуск версии](docs/ru/RELEASING.md) |

[Задать вопрос](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Предложить идею](https://github.com/mr-lexus/babelhack/discussions/categories/ideas) · [Сообщить об ошибке](https://github.com/mr-lexus/babelhack/issues/new/choose) · [Приватно сообщить об уязвимости](SECURITY.md)

© mr-lexus и участники проекта · [Apache License 2.0](LICENSE) · [NOTICE](NOTICE)
