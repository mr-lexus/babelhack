# Publicar uma versão para desktop

[← Documentação](README.md)

Use a mesma versão nos arquivos abaixo. Em `package-lock.json`, atualize a versão na raiz e em `packages[""]`.

[package.json](../../package.json) · [package-lock.json](../../package-lock.json) · [src-tauri/Cargo.toml](../../src-tauri/Cargo.toml) · [src-tauri/Cargo.lock](../../src-tauri/Cargo.lock) · [src-tauri/tauri.conf.json](../../src-tauri/tauri.conf.json)

Atualize o histórico de alterações e crie `docs/<lang>/releases/<version>.md` em cada idioma. Use links absolutos nas notas. O GitHub usa o arquivo em russo para o rascunho.

```sh
node scripts/check-docs.mjs
```

Execute as verificações, incorpore as alterações à `main` e inicie o fluxo de trabalho manualmente.

```sh
gh workflow run desktop.yml --ref main -f release=true
```

[Desktop builds](../../.github/workflows/desktop.yml) · Só a tarefa de publicação tem acesso de gravação ao repositório. Ela usa `GITHUB_TOKEN` e exige execução manual na `main` com `release=true`. Pull requests não podem criar versões.

## Conferir o rascunho

Aguarde os testes de interface e as cinco compilações nativas. No macOS, `codesign` verifica a integridade e `lipo` confere a arquitetura. A assinatura é ad hoc, sem notarização da Apple. Os pacotes do Windows não têm assinatura Authenticode. Mantenha as chaves de assinatura fora do Git.

Os scripts reúnem os pacotes, verificam versões, nomes e tamanhos e geram `SHA256SUMS.txt`. O rascunho deve ter exatamente 17 pacotes e o arquivo de somas de verificação.

12 × Babel Hack + 5 × [Babel Hack Engines](../../engines/README.md) + `SHA256SUMS.txt`

[scripts/package-engines.py](../../scripts/package-engines.py) · [scripts/collect-release.py](../../scripts/collect-release.py) · [scripts/verify-release.py](../../scripts/verify-release.py)

Confira as notas, o commit testado e os resultados da integração contínua. Teste a instalação e a demonstração nos dispositivos disponíveis. Para publicar, substitua `<version>` pelo número da versão.

```sh
gh release edit "v<version>" --draft=false --latest
```

Publique as correções com um novo número. Atualize o [site](WEBSITE.md) após a publicação.

---

[Русский](../ru/RELEASING.md) · [English](../en/RELEASING.md) · [Українська](../uk/RELEASING.md) · [Deutsch](../de/RELEASING.md) · [Français](../fr/RELEASING.md) · [Español](../es/RELEASING.md) · **Português** · [Italiano](../it/RELEASING.md) · [Nederlands](../nl/RELEASING.md) · [Polski](../pl/RELEASING.md) · [Română](../ro/RELEASING.md) · [日本語](../ja/RELEASING.md) · [한국어](../ko/RELEASING.md) · [中文](../zh/RELEASING.md)
