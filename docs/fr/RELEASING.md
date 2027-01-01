# Publier une version de bureau

[← Documentation](README.md)

Indiquez la même version dans les fichiers ci-dessous. Dans `package-lock.json`, mettez à jour la version à la racine et dans `packages[""]`.

[package.json](../../package.json) · [package-lock.json](../../package-lock.json) · [src-tauri/Cargo.toml](../../src-tauri/Cargo.toml) · [src-tauri/Cargo.lock](../../src-tauri/Cargo.lock) · [src-tauri/tauri.conf.json](../../src-tauri/tauri.conf.json)

Actualisez l’historique et créez `docs/<lang>/releases/<version>.md` dans chaque langue. Utilisez des liens absolus dans les notes. GitHub reprend le fichier russe dans le brouillon.

```sh
node scripts/check-docs.mjs
```

Exécutez les vérifications, fusionnez les modifications dans `main` et lancez le workflow manuellement.

```sh
gh workflow run desktop.yml --ref main -f release=true
```

[Desktop builds](../../.github/workflows/desktop.yml) · Seule la tâche de publication peut écrire dans le dépôt. Elle utilise `GITHUB_TOKEN` et exige un lancement manuel sur `main` avec `release=true`. Une demande de fusion ne peut pas créer de version.

## Vérifier le brouillon

Attendez les tests de l’interface et les cinq compilations natives. Sous macOS, `codesign` vérifie l’intégrité et `lipo` l’architecture. La signature est ad hoc, sans notarisation Apple. Les paquets Windows sont dépourvus de signature Authenticode. Gardez les clés de signature hors de Git.

Les scripts regroupent les paquets, vérifient les versions, les noms et les tailles, puis génèrent `SHA256SUMS.txt`. Le brouillon doit contenir exactement 17 paquets et le fichier de sommes de contrôle.

12 × Babel Hack + 5 × [Babel Hack Engines](../../engines/README.md) + `SHA256SUMS.txt`

[scripts/package-engines.py](../../scripts/package-engines.py) · [scripts/collect-release.py](../../scripts/collect-release.py) · [scripts/verify-release.py](../../scripts/verify-release.py)

Vérifiez les notes, le commit testé et les résultats de l’intégration continue. Essayez l’installation et la démo sur le matériel disponible. Pour publier, remplacez `<version>` par le numéro de version.

```sh
gh release edit "v<version>" --draft=false --latest
```

Publiez les correctifs sous un nouveau numéro. Actualisez le [site](WEBSITE.md) après la publication.

---

[Русский](../ru/RELEASING.md) · [English](../en/RELEASING.md) · [Українська](../uk/RELEASING.md) · [Deutsch](../de/RELEASING.md) · **Français** · [Español](../es/RELEASING.md) · [Português](../pt/RELEASING.md) · [Italiano](../it/RELEASING.md) · [Nederlands](../nl/RELEASING.md) · [Polski](../pl/RELEASING.md) · [Română](../ro/RELEASING.md) · [日本語](../ja/RELEASING.md) · [한국어](../ko/RELEASING.md) · [中文](../zh/RELEASING.md)
