# 기여 방법 · Babel Hack

[← 문서](README.md)

## [오류 신고](https://github.com/mr-lexus/babelhack/issues/new?body=%23%23%23%20%EB%B2%84%EC%A0%84%2C%20%EC%9A%B4%EC%98%81%EC%B2%B4%EC%A0%9C%20%EB%B0%8F%20%EC%95%84%ED%82%A4%ED%85%8D%EC%B2%98%0A%0A%0A%23%23%23%20%EC%9E%AC%ED%98%84%20%EC%A0%88%EC%B0%A8%0A%0A%0A%23%23%23%20%EC%98%88%EC%83%81%20%EA%B2%B0%EA%B3%BC%0A%0A%0A%23%23%23%20%EC%8B%A4%EC%A0%9C%20%EA%B2%B0%EA%B3%BC%0A%0A)

데모나 합성 음성으로 문제를 재현하세요. 버전, 운영체제와 아키텍처를 적고 Linux에서는 X11 또는 Wayland 여부를, 웹사이트에서는 주소와 브라우저를 알려 주세요. 재현 절차, 예상 결과 및 실제 결과를 설명하세요. 키, 프로필 정보, 개인 대화는 제외하세요.

[보안](SECURITY.md) · [Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Ideas](https://github.com/mr-lexus/babelhack/discussions/categories/ideas)

## 빌드 및 테스트

Node.js 22.18+ · Rust stable · [Tauri 2](https://v2.tauri.app/start/prerequisites/) · [시스템 요구 사항](PLATFORMS.md)

- **Windows** — Rust MSVC, Visual Studio Build Tools (C++, Windows SDK) · `npm run build:windows` (NSIS)
- **macOS** — Xcode Command Line Tools · `xcode-select --install`
- **Ubuntu / Debian**

```sh
sudo apt-get update
sudo apt-get install -y libwebkit2gtk-4.1-dev build-essential curl wget file libxdo-dev libssl-dev librsvg2-dev libasound2-dev libdbus-1-dev libayatana-appindicator3-dev patchelf rpm
```

**Tauri**

```sh
npm ci
npm run tauri dev
```

- 화면 소개 · `npm run dev` → [http://127.0.0.1:1430](http://127.0.0.1:1430)
- Windows / macOS / Linux · `npm run build:desktop`
- [app-icon.svg](../../public/brand/app-icon.svg) → `npm run icons`

## Pull request

두 잠금 파일을 모두 유지하세요. 변경 사항을 제출하기 전에 빌드하고 테스트하세요. 하드웨어 테스트와 유료 테스트는 `--ignored` 옵션으로 따로 실행하세요. 일반 테스트는 개인 음성을 녹음하거나 API 비용을 발생시켜서는 안 됩니다.

```sh
npm run format:check
npm run build
npx playwright install chromium webkit
npm test
cargo fmt --manifest-path src-tauri/Cargo.toml --check
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib
cargo clippy --locked --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings
```

문장 순서를 유지하고 번역에 실패하면 원문을 남기세요. 종료 대기 시간을 제한하세요. 변경된 자막 줄만 업데이트하세요. 접근성 이름과 키보드 조작을 확인하세요.

[아키텍처](ARCHITECTURE.md) · [스트리밍 번역](LIVE_TRANSLATION.md) · [시스템 트레이](TRAY.md) · [CI](../../.github/workflows/desktop.yml)

## 문서

모든 언어 폴더의 문서를 업데이트하세요. 파일 이름을 통일하고 각 언어 안에서 상대 링크를 사용하세요. 안내에는 러시아어 버튼 이름을 유지하세요.

```sh
node scripts/check-docs.mjs
```

[LANGUAGES](../../src/types.ts) · [docs/](../README.md) · [프로젝트 웹사이트](WEBSITE.md) · [버전 배포](RELEASING.md)

기여에는 [Apache-2.0](../../LICENSE)이 적용됩니다. 타사 라이선스와 고지를 보존하세요. [NOTICE](../../NOTICE)

---

[Русский](../ru/CONTRIBUTING.md) · [English](../en/CONTRIBUTING.md) · [Українська](../uk/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Română](../ro/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · **한국어** · [中文](../zh/CONTRIBUTING.md)
