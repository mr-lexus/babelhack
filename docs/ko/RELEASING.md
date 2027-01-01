# 데스크톱 버전 배포

[← 문서](README.md)

아래 파일의 버전 번호를 일치시킵니다. `package-lock.json`에서는 최상위 버전과 `packages[""]`의 버전을 모두 갱신합니다.

[package.json](../../package.json) · [package-lock.json](../../package-lock.json) · [src-tauri/Cargo.toml](../../src-tauri/Cargo.toml) · [src-tauri/Cargo.lock](../../src-tauri/Cargo.lock) · [src-tauri/tauri.conf.json](../../src-tauri/tauri.conf.json)

변경 이력을 갱신하고 언어별로 `docs/<lang>/releases/<version>.md`를 만듭니다. 릴리스 노트에는 절대 링크를 사용합니다. GitHub 릴리스 초안에는 러시아어 파일이 들어갑니다.

```sh
node scripts/check-docs.mjs
```

검사를 실행하고 변경 사항을 `main`에 병합한 다음 워크플로를 수동으로 시작합니다.

```sh
gh workflow run desktop.yml --ref main -f release=true
```

[Desktop builds](../../.github/workflows/desktop.yml) · 릴리스 작업에만 저장소 쓰기 권한이 있습니다. 이 작업은 `GITHUB_TOKEN`을 사용하며 `main`에서 `release=true`로 수동 실행해야 합니다. 풀 리퀘스트로는 릴리스를 만들 수 없습니다.

## 초안 확인

화면 테스트와 네이티브 빌드 5종이 끝날 때까지 기다립니다. macOS에서는 `codesign`으로 무결성을, `lipo`로 아키텍처를 확인합니다. Apple 공증 없이 임시 서명만 적용합니다. Windows 패키지에는 Authenticode 서명이 없습니다. 서명 키는 Git에 올리지 마세요.

스크립트가 패키지를 모아 버전, 이름, 크기를 확인한 뒤 `SHA256SUMS.txt`를 생성합니다. 초안에 패키지가 정확히 17개 있고 체크섬 파일이 있는지 확인합니다.

12 × Babel Hack + 5 × [Babel Hack Engines](../../engines/README.md) + `SHA256SUMS.txt`

[scripts/package-engines.py](../../scripts/package-engines.py) · [scripts/collect-release.py](../../scripts/collect-release.py) · [scripts/verify-release.py](../../scripts/verify-release.py)

릴리스 노트, 테스트한 커밋, CI 결과를 대조합니다. 사용 가능한 기기에서 설치와 데모를 시험합니다. 게시할 때 `<version>`을 실제 버전 번호로 바꿉니다.

```sh
gh release edit "v<version>" --draft=false --latest
```

수정판에는 새 버전 번호를 사용합니다. 게시 후 [웹사이트](WEBSITE.md)를 갱신합니다.

---

[Русский](../ru/RELEASING.md) · [English](../en/RELEASING.md) · [Українська](../uk/RELEASING.md) · [Deutsch](../de/RELEASING.md) · [Français](../fr/RELEASING.md) · [Español](../es/RELEASING.md) · [Português](../pt/RELEASING.md) · [Italiano](../it/RELEASING.md) · [Nederlands](../nl/RELEASING.md) · [Polski](../pl/RELEASING.md) · [Română](../ro/RELEASING.md) · [日本語](../ja/RELEASING.md) · **한국어** · [中文](../zh/RELEASING.md)
