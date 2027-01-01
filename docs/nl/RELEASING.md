# Een desktopversie publiceren

[← Documentatie](README.md)

Gebruik in alle onderstaande bestanden hetzelfde versienummer. Werk in `package-lock.json` de versie bij op het hoogste niveau en in `packages[""]`.

[package.json](../../package.json) · [package-lock.json](../../package-lock.json) · [src-tauri/Cargo.toml](../../src-tauri/Cargo.toml) · [src-tauri/Cargo.lock](../../src-tauri/Cargo.lock) · [src-tauri/tauri.conf.json](../../src-tauri/tauri.conf.json)

Werk de wijzigingsgeschiedenis bij en maak voor elke taal `docs/<lang>/releases/<version>.md` aan. Gebruik absolute links in de toelichting. GitHub gebruikt het Russische bestand voor de conceptversie.

```sh
node scripts/check-docs.mjs
```

Voer de controles uit, voeg de wijzigingen samen in `main` en start de workflow handmatig.

```sh
gh workflow run desktop.yml --ref main -f release=true
```

[Desktop builds](../../.github/workflows/desktop.yml) · Alleen de publicatietaak heeft schrijftoegang tot de repository. Deze gebruikt `GITHUB_TOKEN` en vereist een handmatige start op `main` met `release=true`. Pull requests kunnen geen release aanmaken.

## De conceptversie controleren

Wacht op de interfacetests en alle vijf native builds. Op macOS controleert `codesign` de integriteit en `lipo` de architectuur. De ondertekening is ad hoc, zonder notarisatie door Apple. Windows-pakketten hebben geen Authenticode-handtekening. Bewaar ondertekeningssleutels buiten Git.

De scripts verzamelen de pakketten, controleren versies, namen en bestandsgroottes en genereren `SHA256SUMS.txt`. Het concept moet precies 17 pakketten en het bestand met controlesommen bevatten.

12 × Babel Hack + 5 × [Babel Hack Engines](../../engines/README.md) + `SHA256SUMS.txt`

[scripts/package-engines.py](../../scripts/package-engines.py) · [scripts/collect-release.py](../../scripts/collect-release.py) · [scripts/verify-release.py](../../scripts/verify-release.py)

Controleer de toelichting, de geteste commit en de CI-resultaten. Test de installatie en de demo op beschikbare apparaten. Vervang voor publicatie `<version>` door het versienummer.

```sh
gh release edit "v<version>" --draft=false --latest
```

Publiceer correcties onder een nieuw versienummer. Werk de [website](WEBSITE.md) pas na publicatie bij.

---

[Русский](../ru/RELEASING.md) · [English](../en/RELEASING.md) · [Українська](../uk/RELEASING.md) · [Deutsch](../de/RELEASING.md) · [Français](../fr/RELEASING.md) · [Español](../es/RELEASING.md) · [Português](../pt/RELEASING.md) · [Italiano](../it/RELEASING.md) · **Nederlands** · [Polski](../pl/RELEASING.md) · [Română](../ro/RELEASING.md) · [日本語](../ja/RELEASING.md) · [한국어](../ko/RELEASING.md) · [中文](../zh/RELEASING.md)
