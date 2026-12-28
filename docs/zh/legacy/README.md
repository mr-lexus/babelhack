# Interview Translator 开发档案

[← 文档](../README.md)

本页记录早期 Windows 原型。当前实现见 [Babel Hack 架构说明](../ARCHITECTURE.md)。

## 字幕为何会消失

WASAPI 向 Deepgram 提供 16 kHz 单声道音频。调度器优先处理最新的转写版本。OpenAI 返回的译文片段经 Rust 和 Tauri 传递到 React 字幕悬浮窗。

新版本可能在收到 `Done` 之前清空旧草稿。事件丢失会导致画面停留在旧文字上。重新连接会清空音频缓冲区。每行超过 300 个字符的部分会被截断。

## 七项改进计划和报告中的结果

1. 用 `seq` 为各批 `Delta` 编号，收到 `Done` 时核对数量。警告信息可帮助发现遗漏。
2. 将打开 OpenAI 数据流的等待上限设为 30 秒，片段之间的等待上限设为 10 秒。
3. 跳过 `current` 中相同的草稿文字，保留最终修正。
4. 让上一版文字在 200 毫秒内淡出。
5. 按 50 个字符或换行符将词元分组，结束或超时时发送剩余部分。
6. 发出停止信号。计划等待 5 秒，原型实际只等了 100 毫秒就取消任务。
7. 每 5 秒调用一次 `get_overlay_state`。占位函数返回 `None`，因此无法恢复文字。

报告指出，协调任务停止、恢复状态和压力测试仍待完成。现在 Babel Hack 通过 [`get_session_state`](../../../src/session-store.ts) 读取带版本号的状态快照。

## 含代码的俄文原始资料

[分析](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/ANALYSIS.md) · [实施计划](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_PLAN.md) · [实施报告](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_COMPLETED.md)

---

[Русский](../../ru/legacy/README.md) · [English](../../en/legacy/README.md) · [Українська](../../uk/legacy/README.md) · [Deutsch](../../de/legacy/README.md) · [Français](../../fr/legacy/README.md) · [Español](../../es/legacy/README.md) · [Português](../../pt/legacy/README.md) · [Italiano](../../it/legacy/README.md) · [Nederlands](../../nl/legacy/README.md) · [Polski](../../pl/legacy/README.md) · [Română](../../ro/legacy/README.md) · [日本語](../../ja/legacy/README.md) · [한국어](../../ko/legacy/README.md) · **中文**
