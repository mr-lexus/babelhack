# Preparing a desktop release

[← Documentation](README.md)

Prepare the same version across all manifests. Update the root version and `packages[""]` in `package-lock.json`.

[package.json](../../package.json) · [package-lock.json](../../package-lock.json) · [src-tauri/Cargo.toml](../../src-tauri/Cargo.toml) · [src-tauri/Cargo.lock](../../src-tauri/Cargo.lock) · [src-tauri/tauri.conf.json](../../src-tauri/tauri.conf.json)

Update the changelog and create `docs/<lang>/releases/<version>.md` in every language. Use absolute links in the notes. GitHub uses the Russian file for the draft.

```sh
node scripts/check-docs.mjs
```

Run the checks, merge the changes into `main` and start the workflow manually.

```sh
gh workflow run desktop.yml --ref main -f release=true
```

[Desktop builds](../../.github/workflows/desktop.yml) · Only the release job can write repository contents. It uses `GITHUB_TOKEN` and requires a manual run on `main` with `release=true`. Pull requests cannot create releases.

## Inspect the draft

Wait for the frontend and all five native builds. On macOS, `codesign` checks integrity and `lipo` checks architecture. Signing is ad hoc without notarization. Windows builds lack Authenticode. Keep signing credentials out of Git.

The scripts collect the packages, check versions, names and sizes, then generate `SHA256SUMS.txt`. Expect exactly 17 packages and the checksum file.

12 × Babel Hack + 5 × [Babel Hack Engines](../../engines/README.md) + `SHA256SUMS.txt`

[scripts/package-engines.py](../../scripts/package-engines.py) · [scripts/collect-release.py](../../scripts/collect-release.py) · [scripts/verify-release.py](../../scripts/verify-release.py)

Review the notes, tested commit and CI results. Try installation and demo playback on available hardware. Publish with the actual version in place of `<version>`.

```sh
gh release edit "v<version>" --draft=false --latest
```

Ship corrections under a new version. Update the [website](WEBSITE.md) only after publication.

---

[Русский](../ru/RELEASING.md) · **English** · [Українська](../uk/RELEASING.md) · [Deutsch](../de/RELEASING.md) · [Français](../fr/RELEASING.md) · [Español](../es/RELEASING.md) · [Português](../pt/RELEASING.md) · [Italiano](../it/RELEASING.md) · [Nederlands](../nl/RELEASING.md) · [Polski](../pl/RELEASING.md) · [Română](../ro/RELEASING.md) · [日本語](../ja/RELEASING.md) · [한국어](../ko/RELEASING.md) · [中文](../zh/RELEASING.md)
