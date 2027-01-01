# 실시간 자막이 확정되는 과정

[← 문서](README.md)

약 480밀리초 동안 소리가 없거나 발화가 10초간 이어지면 구간 처리를 시작합니다. SSE는 텍스트를 나누어 보내고 JSON은 한 번에 보냅니다. 2초 분량의 테스트 음성 처리에 2초 넘게 걸리면 더 작은 모델을 사용해 보세요.

**Deepgram** · `is_final`은 음성의 한 부분이 확정되었음을 뜻합니다. `speech_final`과 `UtteranceEnd`만으로는 문장을 끝내지 않습니다. 문장이 끝난 것으로 보일 때 별개의 문장이 시작되거나 650밀리초 동안 새 텍스트가 없으면 경계를 확정합니다. 그 외에는 1,800밀리초를 기다립니다. 미확정 부분이 남아 있으면 타이머로 문장을 나누지 않습니다. 약어나 긴 휴지 때문에 잘못 나눌 수 있습니다.

72단어 또는 600자에 도달하면 확정된 패킷의 경계에서 구절을 끝냅니다. 연결이 끊기면 확정된 부분은 번역으로 보내고 미확정 부분에는 경고를 따로 표시합니다.

**SSE** · 3단어 또는 16자부터 최소 750밀리초 간격으로 초안을 요청합니다. 선택한 번역 서비스에 현재 구절, 직전 문맥, 용어집, 해당하는 초안을 보냅니다. 수정이 들어오면 오래된 요청을 취소합니다. 내용이 일치하면 초안을 최종 번역으로 재사용할 수 있습니다. 약 80밀리초마다 온전한 단어를 표시하되 마지막 두 단어 또는 CJK 문자 네 개는 보류합니다. 첫 부분을 다시 쓴 경우 응답이 완료되면 교체합니다.

초안의 제한 시간은 5초, 최종 번역은 시도당 10초입니다. 시간 초과, 네트워크 오류 또는 HTTP 5xx가 발생하면 250밀리초 후 최종 번역을 한 번 더 시도합니다. 빈 응답과 `finish_reason: "stop"`이 없는 스트림은 실패로 처리합니다. 원문은 오류 표시와 함께 제자리에 남습니다. 다음 번역이 성공하면 경고가 사라집니다.

[stream.rs](../../src-tauri/src/recognition/stream.rs) · [segments.rs](../../src-tauri/src/recognition/segments.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) · [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) · [runtime.rs](../../src-tauri/src/runtime.rs)

## 검증

`npm run test:rust`는 오프라인 로직을, `npm test`는 자막 표시와 스크롤을 검사합니다. 아래 Windows 선택 테스트는 저장된 키로 합성 음성을 Deepgram에, 텍스트를 OpenAI에 보냅니다. **두 서비스 모두 요금이 발생할 수 있습니다.** `artifacts/coherent-audio-replay.json`에서 단어가 누락되거나 중복되었는지 확인하세요.

```powershell
powershell -NoProfile -File scripts/generate-smoke-audio.ps1 -Coherent
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib live_coherent_audio_pipeline -- --ignored --nocapture
```

이전 텍스트 테스트 `live_coherent_sentence_replay`에서는 조각 다섯 개로 1,110밀리초 후 초안이 나타났고 11,934밀리초 후 한 문장이 완성되었습니다. 별도의 음성 테스트에서는 확정된 패킷 네 개로 재생 시간을 포함해 18.56초 만에 두 문장이 완성되었습니다. 실제 지연 시간은 달라질 수 있습니다.

## 참고 자료

[Deepgram](https://developers.deepgram.com/docs/understand-endpointing-interim-results) · [Google Translate](https://research.google/blog/stabilizing-live-speech-translation-in-google-translate/) · [Amazon Transcribe](https://docs.aws.amazon.com/transcribe/latest/dg/streaming-partial-results.html) · [Azure Speech](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/captioning-concepts)

---

[Русский](../ru/LIVE_TRANSLATION.md) · [English](../en/LIVE_TRANSLATION.md) · [Українська](../uk/LIVE_TRANSLATION.md) · [Deutsch](../de/LIVE_TRANSLATION.md) · [Français](../fr/LIVE_TRANSLATION.md) · [Español](../es/LIVE_TRANSLATION.md) · [Português](../pt/LIVE_TRANSLATION.md) · [Italiano](../it/LIVE_TRANSLATION.md) · [Nederlands](../nl/LIVE_TRANSLATION.md) · [Polski](../pl/LIVE_TRANSLATION.md) · [Română](../ro/LIVE_TRANSLATION.md) · [日本語](../ja/LIVE_TRANSLATION.md) · **한국어** · [中文](../zh/LIVE_TRANSLATION.md)
