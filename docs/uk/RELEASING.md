# Випуск настільного застосунку

[← Документація](README.md)

Укажіть однакову версію в усіх файлах нижче. У `package-lock.json` оновіть версію в корені та в `packages[""]`.

[package.json](../../package.json) · [package-lock.json](../../package-lock.json) · [src-tauri/Cargo.toml](../../src-tauri/Cargo.toml) · [src-tauri/Cargo.lock](../../src-tauri/Cargo.lock) · [src-tauri/tauri.conf.json](../../src-tauri/tauri.conf.json)

Оновіть історію змін і створіть `docs/<lang>/releases/<version>.md` для кожної мови. В описі випуску використовуйте абсолютні посилання. У чернетку GitHub потрапить російська версія.

```sh
node scripts/check-docs.mjs
```

Виконайте перевірки, об’єднайте зміни з `main` і запустіть збирання вручну.

```sh
gh workflow run desktop.yml --ref main -f release=true
```

[Desktop builds](../../.github/workflows/desktop.yml) · Лише завдання випуску має право запису в репозиторій. Воно використовує `GITHUB_TOKEN` і вимагає ручного запуску з `main` з параметром `release=true`. Запит на злиття не створює випуску.

## Перевірка чернетки

Дочекайтеся перевірки інтерфейсу й п’яти нативних збірок. У macOS `codesign` перевіряє цілісність, а `lipo` — архітектуру. Підпис ad hoc без нотаризації Apple. У Windows немає підпису Authenticode. Не додавайте ключі підпису до Git.

Скрипти збирають пакунки, перевіряють версії, назви й розміри, а потім створюють `SHA256SUMS.txt`. У чернетці має бути рівно 17 пакунків і файл контрольних сум.

12 × Babel Hack + 5 × [Babel Hack Engines](../../engines/README.md) + `SHA256SUMS.txt`

[scripts/package-engines.py](../../scripts/package-engines.py) · [scripts/collect-release.py](../../scripts/collect-release.py) · [scripts/verify-release.py](../../scripts/verify-release.py)

Звірте опис, перевірений коміт і результати CI. На доступних пристроях перевірте встановлення й демо. Для публікації замініть `<version>` на номер версії.

```sh
gh release edit "v<version>" --draft=false --latest
```

Випускайте виправлення під новим номером. Оновлюйте [сайт](WEBSITE.md) після публікації.

---

[Русский](../ru/RELEASING.md) · [English](../en/RELEASING.md) · **Українська** · [Deutsch](../de/RELEASING.md) · [Français](../fr/RELEASING.md) · [Español](../es/RELEASING.md) · [Português](../pt/RELEASING.md) · [Italiano](../it/RELEASING.md) · [Nederlands](../nl/RELEASING.md) · [Polski](../pl/RELEASING.md) · [Română](../ro/RELEASING.md) · [日本語](../ja/RELEASING.md) · [한국어](../ko/RELEASING.md) · [中文](../zh/RELEASING.md)
