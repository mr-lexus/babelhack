# Publikowanie wersji komputerowej

[← Dokumentacja](README.md)

Ustaw tę samą wersję w poniższych plikach. W `package-lock.json` zaktualizuj wersję na najwyższym poziomie oraz w `packages[""]`.

[package.json](../../package.json) · [package-lock.json](../../package-lock.json) · [src-tauri/Cargo.toml](../../src-tauri/Cargo.toml) · [src-tauri/Cargo.lock](../../src-tauri/Cargo.lock) · [src-tauri/tauri.conf.json](../../src-tauri/tauri.conf.json)

Zaktualizuj historię zmian i utwórz `docs/<lang>/releases/<version>.md` dla każdego języka. W opisie wydania stosuj odnośniki bezwzględne. GitHub używa rosyjskiego pliku do utworzenia wersji roboczej.

```sh
node scripts/check-docs.mjs
```

Uruchom kontrole, scal zmiany z `main` i ręcznie uruchom proces kompilacji.

```sh
gh workflow run desktop.yml --ref main -f release=true
```

[Desktop builds](../../.github/workflows/desktop.yml) · Tylko zadanie publikacji może zapisywać dane w repozytorium. Używa `GITHUB_TOKEN` i wymaga ręcznego uruchomienia na `main` z `release=true`. Żądania scalenia nie tworzą wydań.

## Kontrola wersji roboczej

Poczekaj na wyniki testów interfejsu i pięciu natywnych kompilacji. W macOS `codesign` sprawdza integralność, a `lipo` architekturę. Podpis jest typu ad hoc, bez notaryzacji Apple. Pakiety Windows nie mają podpisu Authenticode. Nie umieszczaj kluczy podpisu w Git.

Skrypty zbierają pakiety, sprawdzają wersje, nazwy i rozmiary, a następnie generują `SHA256SUMS.txt`. Wersja robocza powinna zawierać dokładnie 17 pakietów i plik sum kontrolnych.

12 × Babel Hack + 5 × [Babel Hack Engines](../../engines/README.md) + `SHA256SUMS.txt`

[scripts/package-engines.py](../../scripts/package-engines.py) · [scripts/collect-release.py](../../scripts/collect-release.py) · [scripts/verify-release.py](../../scripts/verify-release.py)

Sprawdź opis, przetestowany commit i wyniki CI. Przetestuj instalację i demo na dostępnych urządzeniach. Przed publikacją zastąp `<version>` numerem wersji.

```sh
gh release edit "v<version>" --draft=false --latest
```

Publikuj poprawki z nowym numerem wersji. Zaktualizuj [witrynę](WEBSITE.md) dopiero po publikacji.

---

[Русский](../ru/RELEASING.md) · [English](../en/RELEASING.md) · [Українська](../uk/RELEASING.md) · [Deutsch](../de/RELEASING.md) · [Français](../fr/RELEASING.md) · [Español](../es/RELEASING.md) · [Português](../pt/RELEASING.md) · [Italiano](../it/RELEASING.md) · [Nederlands](../nl/RELEASING.md) · **Polski** · [Română](../ro/RELEASING.md) · [日本語](../ja/RELEASING.md) · [한국어](../ko/RELEASING.md) · [中文](../zh/RELEASING.md)
