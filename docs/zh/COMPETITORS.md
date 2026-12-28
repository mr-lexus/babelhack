# Babel Hack 为什么同时显示原文和译文

[← 文档](README.md)

2026 年 10 月 3 日，团队为设计 0.2 版查阅了各厂商的官方资料。此次调研没有比较价格，也没有独立测量准确率和延迟。

| 产品 | 文档列出的功能 | Babel Hack 的设计选择 |
| --- | --- | --- |
| [Maestra](https://live.maestra.ai/transcribe/) | 实时字幕、翻译、术语表和摘要 | 在同一窗口显示两种语言并提供演示 |
| [Wordly](https://www.wordly.ai/translation-software) | 字幕、悬浮窗、[术语表](https://help.wordly.ai/creating-glossaries)和转写记录 | 允许调整字幕并保存结果 |
| [Notta](https://support.notta.ai/hc/en-us/articles/45649026891419-What-is-included-in-each-Notta-plan) | 双语转写、搜索、笔记和导出 | 搜索以往对话，导出为 TXT、Markdown 或 JSON |

## 桌面应用的功能范围

用户使用自己的 API 密钥。历史记录保存在本机，无需另行注册 Babel Hack 账号。

立即显示临时识别结果，再按顺序翻译完整句子，有助于减少字幕闪烁和漏译，同时控制费用。后续版本加入了[临时译文](LIVE_TRANSLATION.md)。

术语表向 OpenAI 提供首选译法，不会训练 Deepgram，也无法保证始终使用指定措辞。

当时的版本未包含云端共享、摘要、日历机器人、配音、说话人识别、麦克风输入和离线模型。

---

[Русский](../ru/COMPETITORS.md) · [English](../en/COMPETITORS.md) · [Українська](../uk/COMPETITORS.md) · [Deutsch](../de/COMPETITORS.md) · [Français](../fr/COMPETITORS.md) · [Español](../es/COMPETITORS.md) · [Português](../pt/COMPETITORS.md) · [Italiano](../it/COMPETITORS.md) · [Nederlands](../nl/COMPETITORS.md) · [Polski](../pl/COMPETITORS.md) · [Română](../ro/COMPETITORS.md) · [日本語](../ja/COMPETITORS.md) · [한국어](../ko/COMPETITORS.md) · **中文**
