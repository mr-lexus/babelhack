# Babel Hack 아키텍처

[← 문서](README.md)

Tauri 2에서 Rust 코드가 한 번에 세션 하나를 관리합니다. 기본 창과 자막 창은 타입이 지정된 메시지로 세션 상태를 받습니다. 두 창 모두 React 18, TypeScript, Vite를 사용합니다.

각 세션은 프로필 두 개를 사용합니다. Deepgram과 Vosk는 실시간으로 텍스트를 반환합니다. Whisper와 Audio Transcriptions는 음성을 구간별로 처리합니다. 앱은 오디오 캡처 전에 선택한 로컬 엔진을 시작합니다.

```text
WASAPI / CoreAudio Process Tap / PulseAudio monitor
  → PCM (mono, 16 kHz, 50 × 40 ms) → Deepgram | Vosk | Whisper | Audio Transcriptions
  → TranscriptReconciler → FIFO (32) + watch (1)
  → Chat Completions (SSE | JSON) → Runtime
  → session-state / history-changed → React
```

| 소스 코드 | 확인할 사항 |
| --- | --- |
| [audio.rs](../../src-tauri/src/audio.rs) · [macos_tap.rs](../../src-tauri/src/macos_tap.rs) · [platform.rs](../../src-tauri/src/platform.rs) | 선택한 출력의 ID로 소리를 캡처합니다. Linux는 해당 출력의 PulseAudio 또는 PipeWire 모니터를 사용합니다. macOS에서는 마이크가 달린 헤드셋에서도 CoreAudio가 재생음만 캡처합니다. 출력이 없으면 오류를 표시합니다. |
| [recognition.rs](../../src-tauri/src/recognition.rs) · [dg.rs](../../src-tauri/src/dg.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) | Deepgram 연결 제한 시간은 15초, 전송 제한 시간은 2초입니다. 3초 동안 전송이 없으면 `KeepAlive`를 보냅니다. 일시적 장애가 발생하면 2–16초 대기하고 8회 연속 실패하면 인식을 종료합니다. 누락된 소리는 복구할 수 없습니다. |
| [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) | 한 번에 하나의 요청을 처리합니다. 확정된 구절은 최대 32개까지 순서대로 대기합니다. 초안은 최신 후보만 유지합니다. 대기열이 가득 차면 인식을 중지하고 원문에 표시합니다. 10,000개에 도달하면 새 세션을 시작하세요. |
| [runtime.rs](../../src-tauri/src/runtime.rs) · [session-store.ts](../../src/session-store.ts) · [Overlay.tsx](../../src/Overlay.tsx) | 각 창은 상태를 가져오기 전에 이벤트를 구독하고 이전 버전을 무시합니다. 기본 창은 600밀리초마다, 자막 창은 2초마다 상태를 확인해 누락된 변경 사항을 복구합니다. 고정 ID와 참조 재사용 덕분에 React는 바뀌지 않은 줄을 다시 그리지 않습니다. |

## 세션 관리 및 저장

`AppState`는 활성 `Session`과 공유 `Runtime`을 보유합니다. 일시 정지하면 장치를 해제하지만 대기 중이던 번역은 완료될 수 있습니다. 재개하면 같은 출력을 다시 엽니다. 종료할 때는 장치를 해제하고 `CloseStream` (Deepgram)을 보냅니다. 인식과 번역이 끝나기를 합계 8초간 기다린 후 남은 작업을 취소하고 미완료 항목을 표시합니다.

앱은 설정과 기록을 임시 파일에 쓰고 동기화한 후 이름을 변경합니다. `config.json`이 없으면 기본값을 사용합니다. 읽기 오류가 발생하면 세션 시작과 프로필 덮어쓰기를 막습니다. 이전 키는 각각 운영체제의 자격 증명 저장소로 옮기는 데 성공할 때까지 유지합니다. `sessions/<id>.json`은 암호화되지 않습니다. 데모와 저장하지 않는 세션은 메모리에만 남습니다. 소리는 디스크에 저장하지 않습니다.

[providers.rs](../../src-tauri/src/providers.rs) · [engines.rs](../../src-tauri/src/engines.rs) · [model_files.rs](../../src-tauri/src/model_files.rs) · [Connection.tsx](../../src/Connection.tsx) · [ModelPicker.tsx](../../src/ModelPicker.tsx)

[lib.rs](../../src-tauri/src/lib.rs) · [history.rs](../../src-tauri/src/history.rs) · [config.rs](../../src-tauri/src/config.rs) · [secure.rs](../../src-tauri/src/secure.rs) · [metrics.rs](../../src-tauri/src/metrics.rs)

[api.ts](../../src/api.ts) · [App.tsx](../../src/App.tsx) · [Settings.tsx](../../src/Settings.tsx) · [hooks.ts](../../src/hooks.ts) · [Transcript.tsx](../../src/Transcript.tsx) · [export.ts](../../src/export.ts)

[실시간 자막이 확정되는 과정](LIVE_TRANSLATION.md) · [시스템 트레이](TRAY.md)

---

[Русский](../ru/ARCHITECTURE.md) · [English](../en/ARCHITECTURE.md) · [Українська](../uk/ARCHITECTURE.md) · [Deutsch](../de/ARCHITECTURE.md) · [Français](../fr/ARCHITECTURE.md) · [Español](../es/ARCHITECTURE.md) · [Português](../pt/ARCHITECTURE.md) · [Italiano](../it/ARCHITECTURE.md) · [Nederlands](../nl/ARCHITECTURE.md) · [Polski](../pl/ARCHITECTURE.md) · [Română](../ro/ARCHITECTURE.md) · [日本語](../ja/ARCHITECTURE.md) · **한국어** · [中文](../zh/ARCHITECTURE.md)
