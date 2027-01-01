# Безпека · Babel Hack

[← Документація](README.md)

**[Повідомити про вразливість приватно](https://github.com/mr-lexus/babelhack/security/advisories/new)**

Укажіть версію, кроки відтворення та можливі наслідки. Якщо форма недоступна, попросіть в [Issues](https://github.com/mr-lexus/babelhack/issues/new/choose) приватний канал без технічних подробиць. Не публікуйте ключі, профіль чи розмови. Виправлення виходять у нових версіях поточної гілки 0.x.

## Що чує Babel Hack?

Увесь звук вибраного виходу разом зі сповіщеннями. Виділити окрему програму не можна. Мікрофон не використовується.

Звук надходить до розпізнавача. У гібридному режимі з локальним розпізнаванням хмарний перекладач отримує текст, контекст і словник. Перевірте одержувачів. Ключ прив’язано до профілю, адреси, протоколу та способу авторизації. Локальний сервер може передавати дані далі.

## Де зберігаються дані?

Програма не зберігає звук. Історія залишається на комп’ютері без шифрування. Її збереження можна вимкнути. Ключі зберігаються в Credential Manager, Keychain або Secret Service. За замовчуванням історію ввімкнено.

Демо EN → RU не надсилає запитів і не зберігає історії. Під час перекладу обробка даних залежить від ваших облікових записів у провайдерів. Щоб вимкнути історію, зніміть прапорець **Зберігати історію на комп’ютері** до початку сеансу. Натисніть **Зберегти налаштування**. Видалення сеансу не зачіпає експортовані файли.

## Профіль і оновлення

Перед оновленням вийдіть із програми через трей. Не запускайте дві версії з одним профілем. Збережено шляхи й простір імен ключів Interview Translator. Задайте абсолютний шлях у `BABELHACK_DATA_DIR` або старій змінній `INTERVIEW_TRANSLATOR_DATA_DIR`, щоб змінити папку. Системне сховище ключів залишиться тим самим.

| Операційна система | `config.json` · `sessions/` · `app.log` · `models/` |
| --- | --- |
| Windows | `%APPDATA%\interview-translator` |
| macOS | `~/Library/Application Support/interview-translator` |
| Linux | `$XDG_CONFIG_HOME/interview-translator` / `~/.config/interview-translator` |

[Встановлення · SHA256SUMS.txt](PLATFORMS.md) · [Системний трей](TRAY.md)

## Перевірка залежностей

`npm audit` · [audit-rust-dependencies.py](../../scripts/audit-rust-dependencies.py) · [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md) · [Перевірки й аудит](AUDIT.md)

---

[Русский](../ru/SECURITY.md) · [English](../en/SECURITY.md) · **Українська** · [Deutsch](../de/SECURITY.md) · [Français](../fr/SECURITY.md) · [Español](../es/SECURITY.md) · [Português](../pt/SECURITY.md) · [Italiano](../it/SECURITY.md) · [Nederlands](../nl/SECURITY.md) · [Polski](../pl/SECURITY.md) · [Română](../ro/SECURITY.md) · [日本語](../ja/SECURITY.md) · [한국어](../ko/SECURITY.md) · [中文](../zh/SECURITY.md)
