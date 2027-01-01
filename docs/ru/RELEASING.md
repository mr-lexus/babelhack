# Выпуск настольного приложения

[← Документация](README.md)

Укажите одну версию во всех файлах ниже. В `package-lock.json` обновите версию в корне и в `packages[""]`.

[package.json](../../package.json) · [package-lock.json](../../package-lock.json) · [src-tauri/Cargo.toml](../../src-tauri/Cargo.toml) · [src-tauri/Cargo.lock](../../src-tauri/Cargo.lock) · [src-tauri/tauri.conf.json](../../src-tauri/tauri.conf.json)

Обновите историю изменений и создайте `docs/<lang>/releases/<version>.md` на каждом языке. Используйте абсолютные ссылки в описании выпуска. В черновик GitHub попадёт русская версия.

```sh
node scripts/check-docs.mjs
```

Выполните проверки, внесите изменения в `main` и запустите процесс сборки вручную.

```sh
gh workflow run desktop.yml --ref main -f release=true
```

[Desktop builds](../../.github/workflows/desktop.yml) · Запись в репозиторий разрешена только заданию выпуска. Оно использует `GITHUB_TOKEN` и требует ручного запуска из `main` с `release=true`. Запрос на слияние не создаёт выпуск.

## Проверка черновика

Дождитесь проверки интерфейса и пяти нативных сборок. На macOS `codesign` проверяет целостность, а `lipo` — архитектуру. Подпись ad hoc без нотариального заверения Apple. В Windows нет подписи Authenticode. Не добавляйте ключи подписи в Git.

Скрипты собирают пакеты, проверяют версии, имена и размеры, затем создают `SHA256SUMS.txt`. В черновике должно быть ровно 17 пакетов и файл контрольных сумм.

12 × Babel Hack + 5 × [Babel Hack Engines](../../engines/README.md) + `SHA256SUMS.txt`

[scripts/package-engines.py](../../scripts/package-engines.py) · [scripts/collect-release.py](../../scripts/collect-release.py) · [scripts/verify-release.py](../../scripts/verify-release.py)

Сверьте описание, проверенный коммит и результаты CI. На доступных устройствах проверьте установку и демо. Для публикации подставьте номер версии вместо `<version>`.

```sh
gh release edit "v<version>" --draft=false --latest
```

Выпускайте исправления под новым номером. Обновляйте [сайт](WEBSITE.md) после публикации.

---

**Русский** · [English](../en/RELEASING.md) · [Українська](../uk/RELEASING.md) · [Deutsch](../de/RELEASING.md) · [Français](../fr/RELEASING.md) · [Español](../es/RELEASING.md) · [Português](../pt/RELEASING.md) · [Italiano](../it/RELEASING.md) · [Nederlands](../nl/RELEASING.md) · [Polski](../pl/RELEASING.md) · [Română](../ro/RELEASING.md) · [日本語](../ja/RELEASING.md) · [한국어](../ko/RELEASING.md) · [中文](../zh/RELEASING.md)
