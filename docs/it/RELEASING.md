# Pubblicare una versione desktop

[← Documentazione](README.md)

Indica la stessa versione nei file seguenti. In `package-lock.json` aggiornala alla radice e in `packages[""]`.

[package.json](../../package.json) · [package-lock.json](../../package-lock.json) · [src-tauri/Cargo.toml](../../src-tauri/Cargo.toml) · [src-tauri/Cargo.lock](../../src-tauri/Cargo.lock) · [src-tauri/tauri.conf.json](../../src-tauri/tauri.conf.json)

Aggiorna la cronologia e crea `docs/<lang>/releases/<version>.md` per ogni lingua. Usa collegamenti assoluti nelle note. GitHub usa il file russo per la bozza.

```sh
node scripts/check-docs.mjs
```

Esegui i controlli, integra le modifiche in `main` e avvia il flusso di lavoro manualmente.

```sh
gh workflow run desktop.yml --ref main -f release=true
```

[Desktop builds](../../.github/workflows/desktop.yml) · Solo il processo di pubblicazione può scrivere nel repository. Usa `GITHUB_TOKEN` e richiede l’avvio manuale su `main` con `release=true`. Le pull request non possono creare versioni.

## Controllare la bozza

Attendi i test dell’interfaccia e le cinque build native. Su macOS `codesign` verifica l’integrità e `lipo` l’architettura. La firma è ad hoc, senza autenticazione notarile di Apple. I pacchetti Windows non hanno firma Authenticode. Tieni le chiavi di firma fuori da Git.

Gli script raccolgono i pacchetti, verificano versioni, nomi e dimensioni, quindi generano `SHA256SUMS.txt`. La bozza deve contenere esattamente 17 pacchetti e il file delle somme di controllo.

12 × Babel Hack + 5 × [Babel Hack Engines](../../engines/README.md) + `SHA256SUMS.txt`

[scripts/package-engines.py](../../scripts/package-engines.py) · [scripts/collect-release.py](../../scripts/collect-release.py) · [scripts/verify-release.py](../../scripts/verify-release.py)

Verifica le note, il commit testato e i risultati dell’integrazione continua. Prova l’installazione e la demo sui dispositivi disponibili. Per pubblicare, sostituisci `<version>` con il numero di versione.

```sh
gh release edit "v<version>" --draft=false --latest
```

Pubblica le correzioni con un nuovo numero. Aggiorna il [sito](WEBSITE.md) dopo la pubblicazione.

---

[Русский](../ru/RELEASING.md) · [English](../en/RELEASING.md) · [Українська](../uk/RELEASING.md) · [Deutsch](../de/RELEASING.md) · [Français](../fr/RELEASING.md) · [Español](../es/RELEASING.md) · [Português](../pt/RELEASING.md) · **Italiano** · [Nederlands](../nl/RELEASING.md) · [Polski](../pl/RELEASING.md) · [Română](../ro/RELEASING.md) · [日本語](../ja/RELEASING.md) · [한국어](../ko/RELEASING.md) · [中文](../zh/RELEASING.md)
