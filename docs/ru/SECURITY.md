# Безопасность · Babel Hack

[← Документация](README.md)

**[Сообщить об уязвимости приватно](https://github.com/mr-lexus/babelhack/security/advisories/new)**

Укажите версию, шаги воспроизведения и возможные последствия. Если форма недоступна, запросите в [Issues](https://github.com/mr-lexus/babelhack/issues/new/choose) приватный канал без технических подробностей. Не публикуйте ключи, профиль и разговоры. Исправления выходят в новых версиях актуальной ветки 0.x.

## Что слышит Babel Hack?

Весь звук выбранного выхода, включая уведомления. Выбрать одно приложение нельзя. Микрофон не используется. Deepgram получает аудио по WebSocket и возвращает текст по мере речи. OpenAI переводит фразы с учётом предыдущих реплик и вашего словаря терминов.

## Где хранятся данные?

Приложение не сохраняет звук. История хранится на компьютере без шифрования. Её сохранение можно отключить. Ключи находятся в Credential Manager, Keychain или Secret Service. По умолчанию история включена.

Демо EN → RU не отправляет запросов и не сохраняет историю. В живой сессии условия обработки зависят от ваших аккаунтов у провайдеров. Чтобы отключить запись, снимите флажок **Сохранять историю на компьютере** перед началом сессии. Нажмите **Сохранить настройки**. Удаление сессии не удаляет экспортированные файлы.

## Профиль и обновление

Перед обновлением полностью выйдите через трей. Не запускайте две версии с одним профилем. Сохранены пути Interview Translator и пространство имён ключей. Для смены папки задайте абсолютный путь в `BABELHACK_DATA_DIR` или прежней `INTERVIEW_TRANSLATOR_DATA_DIR`. Системное хранилище ключей останется прежним.

| Операционная система | `config.json` · `sessions/` · `app.log` |
| --- | --- |
| Windows | `%APPDATA%\interview-translator` |
| macOS | `~/Library/Application Support/interview-translator` |
| Linux | `$XDG_CONFIG_HOME/interview-translator` / `~/.config/interview-translator` |

[Установка · SHA256SUMS.txt](PLATFORMS.md) · [Системный трей](TRAY.md)

## Проверка зависимостей

`npm audit` · [audit-rust-dependencies.py](../../scripts/audit-rust-dependencies.py) · [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md) · [Проверки и аудит](AUDIT.md)

---

**Русский** · [English](../en/SECURITY.md) · [Українська](../uk/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [Français](../fr/SECURITY.md) · [Español](../es/SECURITY.md) · [Português](../pt/SECURITY.md) · [Italiano](../it/SECURITY.md) · [Nederlands](../nl/SECURITY.md) · [Polski](../pl/SECURITY.md) · [Română](../ro/SECURITY.md) · [日本語](../ja/SECURITY.md) · [한국어](../ko/SECURITY.md) · [中文](../zh/SECURITY.md)
