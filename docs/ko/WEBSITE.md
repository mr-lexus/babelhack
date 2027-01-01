# Babel Hack 웹사이트

[← 문서](README.md)

## 로컬 미리 보기

Node.js 22 이상을 사용해 저장소 루트에서 다음 명령을 실행합니다. 서버가 시작될 때 정적 파일을 `artifacts/pages/`에 생성합니다.

```sh
npm ci
node scripts/serve-website.mjs
```

[미리 보기](http://127.0.0.1:1431/babelhack/) · [공개 사이트](https://mr-lexus.github.io/babelhack/ko.html)

`website/index.html`과 `website/locales/*.json`을 편집합니다. 언어별로 메타데이터, 컨트롤 레이블, 데모 대사 4개가 필요합니다. 빌드 시 특수 문자를 이스케이프하고 필수 필드를 확인합니다. 실행 중인 미리 보기는 `node website/build.mjs`로 갱신합니다.

사이트 루트에서는 저장된 언어가 브라우저 언어보다 우선합니다. JavaScript를 끄면 러시아어 페이지가 열립니다. `en.html`과 `index.html`을 직접 열면 각각 영어판과 러시아어판이 표시됩니다.

데모는 번역 API나 오디오 캡처를 사용하지 않고 로컬 영어 녹음을 재생합니다. 기본 자막은 페이지 언어를 따르며 영어 페이지에서는 러시아어로 표시됩니다. 선택 메뉴는 데모 자막만 바꿉니다.

## 테스트 및 배포

로컬 테스트는 설치된 Chrome과 Playwright의 WebKit을 사용합니다. 언어 목록을 `src/types.ts`의 `LANGUAGES`와 대조하고 재생, 다운로드 17종, 키보드 포커스, 메타데이터, JavaScript가 꺼진 페이지를 확인합니다. 화면 너비는 320–1440px 범위이며 Axe는 390px과 1440px에서 실행합니다.

```sh
npx playwright install chromium webkit
npx playwright test --config=playwright.website.config.ts
npx prettier --check website/index.html website/styles.css website/site.js website/build.mjs website/locales website-tests scripts/serve-website.mjs playwright.website.config.ts
```

[데스크톱 버전 배포](RELEASING.md) 후 패키지, `SHA256SUMS.txt`, 요구 사항, 서명을 확인합니다. `website/build.mjs`의 버전과 `website-tests/landing.spec.ts`의 URL을 갱신합니다. CSS나 JavaScript가 바뀌면 `?v=`도 변경합니다.

[Product website](../../.github/workflows/website.yml) · 풀 리퀘스트에서는 검사만 실행합니다. GitHub Pages는 `main`에서 검증한 빌드를 게시합니다. 공개 사이트에서 직접 링크, 언어 선택, 재생, 다운로드를 확인합니다.

## 사이트 리소스

1200 × 630픽셀 미리 보기 이미지를 만들려면 `website-tests/social-card.html`을 편집하고 `node website-tests/render-social-card.mjs`를 실행합니다. `social-card-v3.png`의 이름을 바꾸면 템플릿과 테스트도 갱신합니다.

데모 프로필을 사용해 앱 창만 캡처하세요. 자막 뒤에는 깔끔한 배경 이미지를 사용하세요. 스크린샷과 동영상에 바탕 화면, 다른 앱 또는 개인 정보가 보이지 않는지 확인하세요.

- [ocean.mp3](../../website/assets/ocean.mp3) — Sound로 만든 14초 분량의 녹음입니다. 대사 시작 시간은 `site.js`에 있습니다.
- [app-overlay.png](../../website/assets/app-overlay.png), [app-session.png](../../website/assets/app-session.png), [app-settings.png](../../website/assets/app-settings.png) — Windows 데모 화면입니다. 자막 창에는 `?overlay=1`을 사용합니다.
- [app-icon.svg](../../public/brand/app-icon.svg) → [website/assets/app-icon.svg](../../website/assets/app-icon.svg)
- [Onest](https://github.com/google/fonts/tree/main/ofl/onest) · [SIL Open Font License 1.1](../../website/assets/Onest-OFL.txt)

---

[Русский](../ru/WEBSITE.md) · [English](../en/WEBSITE.md) · [Українська](../uk/WEBSITE.md) · [Deutsch](../de/WEBSITE.md) · [Français](../fr/WEBSITE.md) · [Español](../es/WEBSITE.md) · [Português](../pt/WEBSITE.md) · [Italiano](../it/WEBSITE.md) · [Nederlands](../nl/WEBSITE.md) · [Polski](../pl/WEBSITE.md) · [Română](../ro/WEBSITE.md) · [日本語](../ja/WEBSITE.md) · **한국어** · [中文](../zh/WEBSITE.md)
