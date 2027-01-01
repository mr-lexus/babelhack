# Babel Hack 架构

[← 文档](README.md)

Tauri 2 中的 Rust 代码一次管理一个会话。主窗口和字幕窗口通过带类型的消息接收会话状态。两个窗口都使用 React 18、TypeScript 和 Vite。

每个会话使用两项配置。Deepgram 和 Vosk 实时返回文本。Whisper 和 Audio Transcriptions 分段处理音频。应用在采集音频前启动所选的本地引擎。

```text
WASAPI / CoreAudio Process Tap / PulseAudio monitor
  → PCM (mono, 16 kHz, 50 × 40 ms) → Deepgram | Vosk | Whisper | Audio Transcriptions
  → TranscriptReconciler → FIFO (32) + watch (1)
  → Chat Completions (SSE | JSON) → Runtime
  → session-state / history-changed → React
```

| 源代码 | 检查要点 |
| --- | --- |
| [audio.rs](../../src-tauri/src/audio.rs) · [macos_tap.rs](../../src-tauri/src/macos_tap.rs) · [platform.rs](../../src-tauri/src/platform.rs) | 程序按所选输出设备的 ID 采集音频。Linux 使用该输出的 PulseAudio 或 PipeWire 监听源。macOS 上的 CoreAudio 即使使用带麦克风的耳机也只采集播放声音。找不到输出时会报错。 |
| [recognition.rs](../../src-tauri/src/recognition.rs) · [dg.rs](../../src-tauri/src/dg.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) | 连接 Deepgram 的超时时间为 15 秒，发送消息为 2 秒。连续 3 秒没有发送数据时，客户端会发送 `KeepAlive`。发生临时故障后等待 2 至 16 秒。连续失败 8 次后停止识别。丢失的音频无法恢复。 |
| [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) | 一次处理一个请求。最多 32 条已确认的语句按顺序排队。草稿只保留最新的候选内容。队列满时停止识别并标记原文。处理 10,000 条语句后，请开始新会话。 |
| [runtime.rs](../../src-tauri/src/runtime.rs) · [session-store.ts](../../src/session-store.ts) · [Overlay.tsx](../../src/Overlay.tsx) | 每个窗口先订阅事件，再获取状态快照，并忽略旧版本。主窗口每 600 毫秒、字幕窗口每 2 秒核对一次状态，以补回遗漏的更新。固定的 ID 和复用的引用让 React 可以跳过未变动的行。 |

## 会话管理与存储

`AppState` 持有当前的 `Session` 和共享的 `Runtime`。暂停会释放设备，排队中的翻译仍可完成。继续时会重新打开同一输出。停止时释放设备并发送 `CloseStream` (Deepgram)。识别和翻译共用 8 秒的结束时限。超时后取消剩余任务并标记未完成的条目。

程序将设置和历史记录写入临时文件，同步后再重命名。缺少 `config.json` 时使用默认值。读取出错时会阻止启动会话和覆盖配置。旧版密钥逐个迁移到系统凭据库，成功后才从原处移除。`sessions/<id>.json` 未加密。演示和未启用保存的会话只留在内存中。音频不会写入磁盘。

[providers.rs](../../src-tauri/src/providers.rs) · [engines.rs](../../src-tauri/src/engines.rs) · [model_files.rs](../../src-tauri/src/model_files.rs) · [Connection.tsx](../../src/Connection.tsx) · [ModelPicker.tsx](../../src/ModelPicker.tsx)

[lib.rs](../../src-tauri/src/lib.rs) · [history.rs](../../src-tauri/src/history.rs) · [config.rs](../../src-tauri/src/config.rs) · [secure.rs](../../src-tauri/src/secure.rs) · [metrics.rs](../../src-tauri/src/metrics.rs)

[api.ts](../../src/api.ts) · [App.tsx](../../src/App.tsx) · [Settings.tsx](../../src/Settings.tsx) · [hooks.ts](../../src/hooks.ts) · [Transcript.tsx](../../src/Transcript.tsx) · [export.ts](../../src/export.ts)

[实时字幕如何定稿](LIVE_TRANSLATION.md) · [系统托盘](TRAY.md)

---

[Русский](../ru/ARCHITECTURE.md) · [English](../en/ARCHITECTURE.md) · [Українська](../uk/ARCHITECTURE.md) · [Deutsch](../de/ARCHITECTURE.md) · [Français](../fr/ARCHITECTURE.md) · [Español](../es/ARCHITECTURE.md) · [Português](../pt/ARCHITECTURE.md) · [Italiano](../it/ARCHITECTURE.md) · [Nederlands](../nl/ARCHITECTURE.md) · [Polski](../pl/ARCHITECTURE.md) · [Română](../ro/ARCHITECTURE.md) · [日本語](../ja/ARCHITECTURE.md) · [한국어](../ko/ARCHITECTURE.md) · **中文**
