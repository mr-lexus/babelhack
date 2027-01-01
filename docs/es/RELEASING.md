# Publicar una versión de escritorio

[← Documentación](README.md)

Usa la misma versión en los archivos siguientes. En `package-lock.json`, actualízala en la raíz y en `packages[""]`.

[package.json](../../package.json) · [package-lock.json](../../package-lock.json) · [src-tauri/Cargo.toml](../../src-tauri/Cargo.toml) · [src-tauri/Cargo.lock](../../src-tauri/Cargo.lock) · [src-tauri/tauri.conf.json](../../src-tauri/tauri.conf.json)

Actualiza el historial y crea `docs/<lang>/releases/<version>.md` en cada idioma. Usa enlaces absolutos en las notas. GitHub utiliza el archivo en ruso para el borrador.

```sh
node scripts/check-docs.mjs
```

Ejecuta las comprobaciones, integra los cambios en `main` e inicia el flujo de trabajo manualmente.

```sh
gh workflow run desktop.yml --ref main -f release=true
```

[Desktop builds](../../.github/workflows/desktop.yml) · Solo la tarea de publicación puede escribir en el repositorio. Usa `GITHUB_TOKEN` y requiere un inicio manual en `main` con `release=true`. Las solicitudes de incorporación no pueden crear versiones.

## Revisar el borrador

Espera a que terminen las pruebas de interfaz y las cinco compilaciones nativas. En macOS, `codesign` verifica la integridad y `lipo` la arquitectura. La firma es ad hoc, sin notarización de Apple. Los paquetes de Windows carecen de firma Authenticode. Mantén las claves de firma fuera de Git.

Los scripts recopilan los paquetes, comprueban versiones, nombres y tamaños y generan `SHA256SUMS.txt`. El borrador debe contener exactamente 17 paquetes y el archivo de sumas de verificación.

12 × Babel Hack + 5 × [Babel Hack Engines](../../engines/README.md) + `SHA256SUMS.txt`

[scripts/package-engines.py](../../scripts/package-engines.py) · [scripts/collect-release.py](../../scripts/collect-release.py) · [scripts/verify-release.py](../../scripts/verify-release.py)

Revisa las notas, el commit probado y los resultados de la integración continua. Prueba la instalación y la demo en los equipos disponibles. Para publicar, sustituye `<version>` por el número de versión.

```sh
gh release edit "v<version>" --draft=false --latest
```

Publica las correcciones con un número nuevo. Actualiza el [sitio web](WEBSITE.md) después de publicar.

---

[Русский](../ru/RELEASING.md) · [English](../en/RELEASING.md) · [Українська](../uk/RELEASING.md) · [Deutsch](../de/RELEASING.md) · [Français](../fr/RELEASING.md) · **Español** · [Português](../pt/RELEASING.md) · [Italiano](../it/RELEASING.md) · [Nederlands](../nl/RELEASING.md) · [Polski](../pl/RELEASING.md) · [Română](../ro/RELEASING.md) · [日本語](../ja/RELEASING.md) · [한국어](../ko/RELEASING.md) · [中文](../zh/RELEASING.md)
