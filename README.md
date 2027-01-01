<p align="center"><img src="public/brand/app-icon.svg" width="72" alt=""></p>

<h1 align="center">Babel Hack</h1>
<p align="center">Субтитры с переводом для видео и звонков<br>Live translated subtitles for Windows, macOS and Linux</p>

[Русский](docs/ru/README.md) · [English](docs/en/README.md) · [Українська](docs/uk/README.md) · [Deutsch](docs/de/README.md) · [Français](docs/fr/README.md) · [Español](docs/es/README.md) · [Português](docs/pt/README.md) · [Italiano](docs/it/README.md) · [Nederlands](docs/nl/README.md) · [Polski](docs/pl/README.md) · [Română](docs/ro/README.md) · [日本語](docs/ja/README.md) · [한국어](docs/ko/README.md) · [中文](docs/zh/README.md)

**[Скачать · Download](https://github.com/mr-lexus/babelhack/releases/latest)** &nbsp;·&nbsp; [Аудиодемо · Try the demo](https://mr-lexus.github.io/babelhack/) &nbsp;·&nbsp; [Установка · Install](docs/PLATFORMS.md) &nbsp;·&nbsp; [Документация · Docs](docs/README.md)

Babel Hack переводит речь, которую вы слышите в наушниках или колонках. Оригинал и перевод видны поверх звонка, видео или лекции. Приложение получает весь звук выбранного выхода, включая уведомления. Микрофон не используется.

![Babel Hack — окно перевода и субтитры · Live session and subtitles](docs/images/babelhack-demo.png)

## Язык интерфейса и подключения

В разделе **Настройки → Язык интерфейса** выберите один из 14 языков и нажмите **Сохранить настройки**. Изменение действует в главном окне, окне субтитров и трее. Приложение запомнит язык при перезапуске. Языки речи и перевода настраиваются отдельно.

В **Настройках** выберите распознавание речи и перевод независимо. Для своего сервера укажите полный адрес метода, при необходимости модель и собственный ключ. Несовместимый API можно подключить через шлюз. Прежняя пара Deepgram и OpenAI продолжает работать.

| Способ работы | Распознавание | Перевод |
| --- | --- | --- |
| Свой сервер, с черновиками | Vosk по WebSocket | Ollama или другой Chat Completions |
| Свой сервер, по фрагментам | whisper.cpp или Audio Transcriptions | Chat Completions с обычным или потоковым ответом |
| Модели под управлением приложения | Whisper GGML | llama.cpp с моделью GGUF |

Для запуска моделей из приложения скачайте [пакет Babel Hack Engines для своей системы](docs/ru/PLATFORMS.md#babel-hack-engines). Файлы моделей загружаются отдельно. Для автономной работы заранее подготовьте обе модели. При работе через сторонние серверы убедитесь, что они сами не обращаются в облако. Для локальных подключений без авторизации ключи не нужны.

Перед разговором проверьте адреса и скорость. При распознавании по фрагментам текст появится после паузы или достижения предельной длины фрагмента. Если обработка медленнее речи, выберите меньшую модель. Проверка внешнего сервиса может тарифицироваться.

## Первый запуск Babel Hack 0.9.0

1. Скачайте [сборку для своей системы](docs/ru/PLATFORMS.md), сверьте контрольную сумму с `SHA256SUMS.txt` и установите приложение.
2. Нажмите **Демо**. Встроенный пример EN → RU работает без ключей, захвата звука и записи в историю. После примера нажмите **Завершить**, даже если на экране уже появилось «Демо завершено».
3. Откройте **Настройки**. Выберите языки, устройство воспроизведения и [профили распознавания и перевода](docs/ru/README.md#подключения). Проверьте оба подключения и нажмите **Сохранить настройки**.
4. Вернитесь на вкладку **Живой перевод**, включите видео и нажмите **Начать перевод**.
5. Кнопка **Окно субтитров** скрывает и показывает субтитры. В Windows и X11 также работает Ctrl+Alt+T, в macOS — ⌘⌥T. В Wayland используйте кнопку.
6. Нажмите **Завершить**. В истории можно найти сохранённый разговор и экспортировать текст в TXT, Markdown или JSON.

**Перед первым переводом** проверьте, кому уйдут данные. Сервис распознавания получает звук, а переводчик получает текст, контекст и словарь. Облачные сервисы могут взимать плату за запросы. История по умолчанию сохраняется локально без шифрования. Её можно отключить в настройках.

> **English** · [Get started](docs/en/README.md) with the key-free demo. To switch the interface to English, choose **Настройки → Язык интерфейса → English** and click **Сохранить настройки**. The app remembers your choice. Select speech recognition and translation separately. You can use cloud services, your own servers or [local models](docs/en/README.md#running-your-own-models).

## Документация

В настройках доступны 14 языков речи и перевода. Распознавание зависит от выбранной модели. Выберите язык руководства вверху страницы или откройте [общий указатель](docs/README.md).

| Задача | Куда перейти |
| --- | --- |
| Установить или обновить | [Windows, macOS и Linux](docs/ru/PLATFORMS.md) · [Что нового в 0.9.0](docs/ru/releases/0.9.0.md) · [История изменений](docs/ru/CHANGELOG.md) |
| Настроить перевод | [Первые шаги](docs/ru/README.md) · [Системный трей](docs/ru/TRAY.md) · [Данные и ключи](docs/ru/SECURITY.md) |
| Изучить код | [Архитектура](docs/ru/ARCHITECTURE.md) · [Потоковый перевод](docs/ru/LIVE_TRANSLATION.md) · [Аудит](docs/ru/AUDIT.md) |
| Участвовать в проекте | [Сборка и тесты](docs/ru/CONTRIBUTING.md) · [Сайт](docs/ru/WEBSITE.md) · [Выпуск версии](docs/ru/RELEASING.md) |

[Задать вопрос](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Предложить идею](https://github.com/mr-lexus/babelhack/discussions/categories/ideas) · [Сообщить об ошибке](https://github.com/mr-lexus/babelhack/issues/new/choose) · [Приватно сообщить об уязвимости](SECURITY.md)

© mr-lexus и участники проекта · [Apache License 2.0](LICENSE) · [NOTICE](NOTICE)
