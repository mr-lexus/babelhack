# Babel Hack 감사 기록

[← 문서](README.md)

아래 결과는 당시 검토한 빌드에 해당합니다. 최근 테스트 결과는 [GitHub Actions](https://github.com/mr-lexus/babelhack/actions)에서, 현재 동작은 [아키텍처](ARCHITECTURE.md)에서 확인하세요.

## 0.8.0 수정 사항

- 프로필을 읽지 못하면 창을 옮길 때도 쓰기를 차단합니다. 파일이 없을 때만 프로필을 새로 만듭니다.
- 음성 인식이 복구 불가능한 오류로 끝나면 오디오 장치를 해제합니다. 연결이 끊겨 번역하지 못한 문장은 앞선 문장 뒤에 표시하고 연결 경고도 유지합니다.
- 마지막 세션을 삭제하면 두 창을 모두 비웁니다. 저장한 세션도 검색할 수 있습니다. 새 문장이 들어오면 폴더를 다시 읽지 않고 해당 세션의 요약만 갱신합니다.
- 트레이와 두 창에 데모 종료를 표시합니다. Playwright는 포트 1422를, Vite와 Tauri는 1430을 사용합니다.

### Windows x64 · 2026년 12월 20일

웹 빌드와 데스크톱 디버그 빌드에 성공했습니다. Rust 테스트 41개, Playwright 테스트 32개(Chromium, WebKit, axe), Clippy, rustfmt, Prettier 검사를 통과했습니다. 별도 프로필에서 두 창, 데모 제어, 검색, 삭제 취소, 종료를 수동으로 확인했습니다.

통합 테스트 7개는 건너뛰었습니다. WebView2 CDP와 트레이의 전체 시나리오, 앱에서 마지막 항목을 실제로 삭제하는 동작, 설치 프로그램, macOS와 Linux는 확인하지 않았습니다.

## 의존성 검사

0.7.0과 후속 검토에서 `npm audit`은 문제를 보고하지 않았습니다. OSV는 매번 레지스트리 패키지 609개를 검사했습니다. 유지보수 종료 알림은 6건(`proc-macro-error`, `unic-*` (5))에서 10건(`chrono`, `zbus_names`, `zvariant`, `zvariant_derive` 추가)으로 늘었습니다. [검사 스크립트](../../scripts/audit-rust-dependencies.py)는 [RUSTSEC-2024-0429](https://rustsec.org/advisories/RUSTSEC-2024-0429.html) 수정 사항을 적용한 로컬 [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md) 버전을 제외합니다.

Windows에서 Cargo.lock을 변경한 후 `cargo tree --locked --manifest-path src-tauri/Cargo.toml -p cpal --depth 1`를 실행하세요. `cpal 0.18.1`에서는 `windows`와 `windows-core`를 모두 0.62.2로 맞췄을 때 동작했습니다. `windows-core` 0.61.2와 조합하면 E0277과 E0599가 발생했습니다.

## 0.2 검토 · 2026년 10월 3일

크기를 제한한 FIFO 대기열이 반복 발화를 포함해 확정된 문장을 보존했습니다. 세션 종료 시 최대 8초를 기다렸습니다. 번역 오류가 나도 원문은 남았고 키는 개별적으로 이전했습니다. rustls를 0.23.43에서 0.23.45로 업데이트해 [RUSTSEC-2026-0285](https://rustsec.org/advisories/RUSTSEC-2026-0285.html) 문제를 해결했습니다.

Rust 테스트 29개, 별도 통합 테스트 3개, Playwright 테스트 7개를 통과했습니다. Windows x64용 EXE와 NSIS 빌드에 성공했습니다. 짧은 합성 음성으로는 API 연결만 확인했습니다. 보고서에는 [RUSTSEC-2024-0370](https://rustsec.org/advisories/RUSTSEC-2024-0370.html)과 [RUSTSEC-2025-0100](https://rustsec.org/advisories/RUSTSEC-2025-0100.html)도 기록했습니다.

[OpenAI](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-5.2) · [Deepgram](https://developers.deepgram.com/reference/speech-to-text/listen-streaming) · [CloseStream](https://developers.deepgram.com/docs/close-stream) · [KeepAlive](https://developers.deepgram.com/docs/audio-keep-alive)

[전체 보고서 보기(러시아어)](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/AUDIT.md)

---

[Русский](../ru/AUDIT.md) · [English](../en/AUDIT.md) · [Українська](../uk/AUDIT.md) · [Deutsch](../de/AUDIT.md) · [Français](../fr/AUDIT.md) · [Español](../es/AUDIT.md) · [Português](../pt/AUDIT.md) · [Italiano](../it/AUDIT.md) · [Nederlands](../nl/AUDIT.md) · [Polski](../pl/AUDIT.md) · [Română](../ro/AUDIT.md) · [日本語](../ja/AUDIT.md) · **한국어** · [中文](../zh/AUDIT.md)
