# Babel Hack 审计记录

[← 文档](README.md)

以下结果仅适用于当时检查的构建版本。近期测试结果见 [GitHub Actions](https://github.com/mr-lexus/babelhack/actions)，当前工作方式见[架构说明](ARCHITECTURE.md)。

## 0.8.0 版修复

- 读取用户配置失败时，应用会阻止写入，移动窗口也不会覆盖配置。只有文件不存在时才会新建配置。
- 语音识别遇到无法恢复的错误时，应用会释放音频设备。断线时，未翻译的文字仍排在先前的句子之后，连接警告也会保留。
- 删除最后一次会话后，两个窗口都会清空。搜索范围包含已保存的会话。收到新句子时只更新对应的会话摘要，无需重新扫描目录。
- 托盘和两个窗口都会显示演示已结束。Playwright 使用端口 1422，Vite 和 Tauri 使用端口 1430。

### Windows x64 · 2026 年 12 月 20 日

网页前端和桌面调试版均构建成功。41 项 Rust 测试、32 项 Playwright 测试（Chromium、WebKit、axe）以及 Clippy、rustfmt、Prettier 检查全部通过。使用独立配置手动检查了两个窗口、演示控制、搜索、取消删除和退出。

跳过了 7 项集成测试。未验证 WebView2 CDP 和托盘的完整操作流程、在应用中实际删除最后一条记录、安装程序、macOS 和 Linux。

## 依赖项检查

在 0.7.0 和后续复查中，`npm audit` 均未报告问题。OSV 每次检查了 609 个注册表软件包。停止维护的通知从 6 条（`proc-macro-error`, `unic-*` (5)）增至 10 条（新增 `chrono`, `zbus_names`, `zvariant`, `zvariant_derive`）。[扫描脚本](../../scripts/audit-rust-dependencies.py)不检查已针对 [RUSTSEC-2024-0429](https://rustsec.org/advisories/RUSTSEC-2024-0429.html) 打补丁的本地 [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md)。

在 Windows 上修改 Cargo.lock 后，请运行 `cargo tree --locked --manifest-path src-tauri/Cargo.toml -p cpal --depth 1`。使用 `cpal 0.18.1` 时，`windows` 和 `windows-core` 均为 0.62.2 的组合已验证可用。搭配 `windows-core` 0.61.2 时会出现 E0277 和 E0599。

## 0.2 版检查 · 2026 年 10 月 3 日

容量有限的 FIFO 队列保留了所有已确认的句子，包括重复发言。会话关闭时最多等待 8 秒。翻译出错时保留原文。每个密钥单独迁移。将 rustls 从 0.23.43 升级到 0.23.45 后修复了 [RUSTSEC-2026-0285](https://rustsec.org/advisories/RUSTSEC-2026-0285.html)。

29 项 Rust 测试、3 项单独运行的集成测试和 7 项 Playwright 测试通过。成功构建 Windows x64 的 EXE 和 NSIS 安装包。简短的合成语音样本只验证了 API 连通性。报告还记录了 [RUSTSEC-2024-0370](https://rustsec.org/advisories/RUSTSEC-2024-0370.html) 和 [RUSTSEC-2025-0100](https://rustsec.org/advisories/RUSTSEC-2025-0100.html)。

[OpenAI](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-5.2) · [Deepgram](https://developers.deepgram.com/reference/speech-to-text/listen-streaming) · [CloseStream](https://developers.deepgram.com/docs/close-stream) · [KeepAlive](https://developers.deepgram.com/docs/audio-keep-alive)

[俄文完整报告](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/AUDIT.md)

---

[Русский](../ru/AUDIT.md) · [English](../en/AUDIT.md) · [Українська](../uk/AUDIT.md) · [Deutsch](../de/AUDIT.md) · [Français](../fr/AUDIT.md) · [Español](../es/AUDIT.md) · [Português](../pt/AUDIT.md) · [Italiano](../it/AUDIT.md) · [Nederlands](../nl/AUDIT.md) · [Polski](../pl/AUDIT.md) · [Română](../ro/AUDIT.md) · [日本語](../ja/AUDIT.md) · [한국어](../ko/AUDIT.md) · **中文**
