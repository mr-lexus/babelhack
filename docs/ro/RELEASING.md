# Publicarea unei versiuni pentru desktop

[← Documentație](README.md)

Folosește aceeași versiune în fișierele de mai jos. În `package-lock.json`, actualizează versiunea la rădăcină și în `packages[""]`.

[package.json](../../package.json) · [package-lock.json](../../package-lock.json) · [src-tauri/Cargo.toml](../../src-tauri/Cargo.toml) · [src-tauri/Cargo.lock](../../src-tauri/Cargo.lock) · [src-tauri/tauri.conf.json](../../src-tauri/tauri.conf.json)

Actualizează istoricul modificărilor și creează `docs/<lang>/releases/<version>.md` pentru fiecare limbă. Folosește linkuri absolute în notele versiunii. GitHub preia fișierul în rusă pentru schiță.

```sh
node scripts/check-docs.mjs
```

Rulează verificările, integrează modificările în `main` și pornește manual fluxul de lucru.

```sh
gh workflow run desktop.yml --ref main -f release=true
```

[Desktop builds](../../.github/workflows/desktop.yml) · Doar sarcina de publicare are drept de scriere în depozit. Aceasta folosește `GITHUB_TOKEN` și necesită pornire manuală pe `main` cu `release=true`. Cererile de integrare nu pot crea versiuni.

## Verificarea schiței

Așteaptă verificarea interfeței și cele cinci compilări native. Pe macOS, `codesign` verifică integritatea, iar `lipo` arhitectura. Semnătura este ad hoc, fără notarizare Apple. Pachetele Windows nu au semnătură Authenticode. Păstrează cheile de semnare în afara Git.

Scripturile colectează pachetele, verifică versiunile, numele și dimensiunile, apoi generează `SHA256SUMS.txt`. Schița trebuie să conțină exact 17 pachete și fișierul cu sume de control.

12 × Babel Hack + 5 × [Babel Hack Engines](../../engines/README.md) + `SHA256SUMS.txt`

[scripts/package-engines.py](../../scripts/package-engines.py) · [scripts/collect-release.py](../../scripts/collect-release.py) · [scripts/verify-release.py](../../scripts/verify-release.py)

Verifică notele, commitul testat și rezultatele integrării continue. Încearcă instalarea și demonstrația pe dispozitivele disponibile. Pentru publicare, înlocuiește `<version>` cu numărul versiunii.

```sh
gh release edit "v<version>" --draft=false --latest
```

Publică remedierile sub un număr nou. Actualizează [site-ul](WEBSITE.md) după publicare.

---

[Русский](../ru/RELEASING.md) · [English](../en/RELEASING.md) · [Українська](../uk/RELEASING.md) · [Deutsch](../de/RELEASING.md) · [Français](../fr/RELEASING.md) · [Español](../es/RELEASING.md) · [Português](../pt/RELEASING.md) · [Italiano](../it/RELEASING.md) · [Nederlands](../nl/RELEASING.md) · [Polski](../pl/RELEASING.md) · **Română** · [日本語](../ja/RELEASING.md) · [한국어](../ko/RELEASING.md) · [中文](../zh/RELEASING.md)
