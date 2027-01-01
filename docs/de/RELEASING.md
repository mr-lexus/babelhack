# Desktop-Version veröffentlichen

[← Dokumentation](README.md)

Trage in allen folgenden Dateien dieselbe Version ein. Aktualisiere in `package-lock.json` die Version auf oberster Ebene und in `packages[""]`.

[package.json](../../package.json) · [package-lock.json](../../package-lock.json) · [src-tauri/Cargo.toml](../../src-tauri/Cargo.toml) · [src-tauri/Cargo.lock](../../src-tauri/Cargo.lock) · [src-tauri/tauri.conf.json](../../src-tauri/tauri.conf.json)

Aktualisiere den Änderungsverlauf und erstelle für jede Sprache `docs/<lang>/releases/<version>.md`. Verwende darin absolute Links. GitHub übernimmt die russische Datei in den Entwurf.

```sh
node scripts/check-docs.mjs
```

Führe die Prüfungen aus, übernimm die Änderungen in `main` und starte den Workflow manuell.

```sh
gh workflow run desktop.yml --ref main -f release=true
```

[Desktop builds](../../.github/workflows/desktop.yml) · Nur der Release-Job hat Schreibzugriff auf das Repository. Er verwendet `GITHUB_TOKEN` und setzt einen manuellen Start auf `main` mit `release=true` voraus. Pull Requests können keine Veröffentlichung anlegen.

## Entwurf prüfen

Warte, bis die Oberfläche geprüft und alle fünf nativen Builds abgeschlossen sind. Unter macOS prüft `codesign` die Integrität und `lipo` die Architektur. Die Signatur ist ad hoc, ohne Apple-Notarisierung. Windows-Pakete haben keine Authenticode-Signatur. Halte Signaturschlüssel aus Git heraus.

Die Skripte sammeln die Pakete, prüfen Versionen, Namen und Größen und erzeugen `SHA256SUMS.txt`. Der Entwurf muss genau 17 Pakete und die Prüfsummendatei enthalten.

12 × Babel Hack + 5 × [Babel Hack Engines](../../engines/README.md) + `SHA256SUMS.txt`

[scripts/package-engines.py](../../scripts/package-engines.py) · [scripts/collect-release.py](../../scripts/collect-release.py) · [scripts/verify-release.py](../../scripts/verify-release.py)

Vergleiche Beschreibung, geprüften Commit und CI-Ergebnisse. Teste Installation und Demo auf verfügbaren Geräten. Ersetze zum Veröffentlichen `<version>` durch die Versionsnummer.

```sh
gh release edit "v<version>" --draft=false --latest
```

Veröffentliche Korrekturen unter einer neuen Versionsnummer. Aktualisiere die [Website](WEBSITE.md) erst nach der Veröffentlichung.

---

[Русский](../ru/RELEASING.md) · [English](../en/RELEASING.md) · [Українська](../uk/RELEASING.md) · **Deutsch** · [Français](../fr/RELEASING.md) · [Español](../es/RELEASING.md) · [Português](../pt/RELEASING.md) · [Italiano](../it/RELEASING.md) · [Nederlands](../nl/RELEASING.md) · [Polski](../pl/RELEASING.md) · [Română](../ro/RELEASING.md) · [日本語](../ja/RELEASING.md) · [한국어](../ko/RELEASING.md) · [中文](../zh/RELEASING.md)
