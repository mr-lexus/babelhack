# Interview Translator 개발 기록

[← 문서](../README.md)

이 문서는 예전 Windows 시제품을 다룹니다. 현재 구현은 [Babel Hack 아키텍처](../ARCHITECTURE.md)에서 확인하세요.

## 자막이 사라질 수 있었던 이유

WASAPI가 16 kHz 모노 오디오를 Deepgram에 전달했습니다. 스케줄러는 최신 인식 결과를 우선 처리했습니다. OpenAI가 번역한 조각은 Rust와 Tauri를 거쳐 React 오버레이에 도착했습니다.

새 버전이 도착하면 `Done`을 받기 전에 임시 번역이 지워질 수 있었습니다. 이벤트를 놓치면 이전 텍스트가 남았고 재연결 시 오디오 버퍼가 비워졌습니다. 한 줄은 300자에서 잘렸습니다.

## 계획한 일곱 가지 변경 사항과 보고된 결과

1. `Delta` 묶음에 `seq`로 번호를 붙이고 `Done`을 받을 때 개수를 확인합니다. 경고로 누락을 감지할 수 있었습니다.
2. OpenAI 스트림을 열 때는 30초, 조각 사이에는 10초의 제한을 둡니다.
3. `current`에 같은 임시 텍스트가 있으면 건너뛰고 최종 수정 사항은 유지합니다.
4. 이전 버전을 200밀리초에 걸쳐 서서히 지웁니다.
5. 50자 또는 줄바꿈까지 토큰을 묶고, 작업이 끝나거나 시간이 초과되면 나머지를 보냅니다.
6. 종료 신호를 보냅니다. 계획상 대기 시간은 5초였지만 시제품은 100밀리초 후 작업을 취소했습니다.
7. 5초마다 `get_overlay_state`를 호출합니다. 임시 함수가 `None`을 반환해 텍스트를 복원할 수 없었습니다.

보고서에 따르면 작업 간 종료 조율, 상태 복원, 부하 테스트가 남아 있었습니다. 현재 Babel Hack은 [`get_session_state`](../../../src/session-store.ts)를 통해 버전이 지정된 상태 스냅샷을 읽습니다.

## 코드가 포함된 러시아어 원문

[분석](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/ANALYSIS.md) · [구현 계획](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_PLAN.md) · [진행 보고서](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_COMPLETED.md)

---

[Русский](../../ru/legacy/README.md) · [English](../../en/legacy/README.md) · [Українська](../../uk/legacy/README.md) · [Deutsch](../../de/legacy/README.md) · [Français](../../fr/legacy/README.md) · [Español](../../es/legacy/README.md) · [Português](../../pt/legacy/README.md) · [Italiano](../../it/legacy/README.md) · [Nederlands](../../nl/legacy/README.md) · [Polski](../../pl/legacy/README.md) · [Română](../../ro/legacy/README.md) · [日本語](../../ja/legacy/README.md) · **한국어** · [中文](../../zh/legacy/README.md)
