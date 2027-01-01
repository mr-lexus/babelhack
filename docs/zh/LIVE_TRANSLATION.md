# 实时字幕如何定稿

[← 文档](README.md)

静音约 480 毫秒或连续说话达 10 秒后，程序开始处理该段音频。SSE 分次返回译文，JSON 一次性返回完整结果。如果处理两秒测试音频的时间超过两秒，请尝试较小的模型。

**Deepgram** · `is_final` 表示一段语音已确认。仅凭 `speech_final` 和 `UtteranceEnd` 无法断句。遇到可能的句末后，如果出现新的独立语句，或 650 毫秒没有新文本，程序就确认句末。其他情况下等待 1,800 毫秒。如果仍有未确认的后续内容，计时器不会触发断句。缩写和长停顿可能导致误判。

达到 72 个词或 600 个字符后，程序在已确认的数据包边界处断句。连接中断时，已确认的部分送去翻译，未确认的尾部单独标注警告。

**SSE** · 达到 3 个词或 16 个字符后开始请求草稿，两次请求至少间隔 750 毫秒。所选翻译服务 会收到当前语句、上文、术语表和适用的草稿。原文更正后会取消过时的请求。内容一致时，草稿可直接用作定稿。程序约每 80 毫秒显示一次完整的词，暂时保留末尾两个词或四个中日韩字符。改写后的开头会等到响应完成再显示。

草稿的时限为 5 秒，定稿每次尝试的时限为 10 秒。遇到超时、网络错误或 HTTP 5xx 时，定稿请求在 250 毫秒后重试一次。空响应或缺少 `finish_reason: "stop"` 的数据流视为失败。原文保留在原位并标有错误。下次翻译成功后警告消失。

[stream.rs](../../src-tauri/src/recognition/stream.rs) · [segments.rs](../../src-tauri/src/recognition/segments.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) · [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) · [runtime.rs](../../src-tauri/src/runtime.rs)

## 验证

`npm run test:rust` 检查离线逻辑，`npm test` 检查字幕的显示和滚动。以下可选的 Windows 测试使用已保存的密钥，将合成语音发送至 Deepgram，将文本发送至 OpenAI。**两项服务都可能收费。** 请检查 `artifacts/coherent-audio-replay.json` 中是否有漏词或重复。

```powershell
powershell -NoProfile -File scripts/generate-smoke-audio.ps1 -Coherent
cargo test --locked --manifest-path src-tauri/Cargo.toml --lib live_coherent_audio_pipeline -- --ignored --nocapture
```

在之前的纯文本测试 `live_coherent_sentence_replay` 中，五个片段在 1,110 毫秒后生成草稿，在 11,934 毫秒后形成一个完整的句子。另一次音频测试将四个已确认的数据包合并为两句话，含播放时间共耗时 18.56 秒。实际延迟因环境而异。

## 参考资料

[Deepgram](https://developers.deepgram.com/docs/understand-endpointing-interim-results) · [Google Translate](https://research.google/blog/stabilizing-live-speech-translation-in-google-translate/) · [Amazon Transcribe](https://docs.aws.amazon.com/transcribe/latest/dg/streaming-partial-results.html) · [Azure Speech](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/captioning-concepts)

---

[Русский](../ru/LIVE_TRANSLATION.md) · [English](../en/LIVE_TRANSLATION.md) · [Українська](../uk/LIVE_TRANSLATION.md) · [Deutsch](../de/LIVE_TRANSLATION.md) · [Français](../fr/LIVE_TRANSLATION.md) · [Español](../es/LIVE_TRANSLATION.md) · [Português](../pt/LIVE_TRANSLATION.md) · [Italiano](../it/LIVE_TRANSLATION.md) · [Nederlands](../nl/LIVE_TRANSLATION.md) · [Polski](../pl/LIVE_TRANSLATION.md) · [Română](../ro/LIVE_TRANSLATION.md) · [日本語](../ja/LIVE_TRANSLATION.md) · [한국어](../ko/LIVE_TRANSLATION.md) · **中文**
