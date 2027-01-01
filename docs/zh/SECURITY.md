# 安全说明 · Babel Hack

[← 文档](README.md)

**[私下报告漏洞](https://github.com/mr-lexus/babelhack/security/advisories/new)**

请说明版本、复现步骤及潜在影响。如果表单不可用，请在 [Issues](https://github.com/mr-lexus/babelhack/issues/new/choose) 中申请私密沟通渠道，勿披露漏洞细节。切勿公开密钥、用户配置或对话。修复会随当前 0.x 系列的新版本发布。

## Babel Hack 能听到什么？

所选输出设备上的所有声音，包括通知音。无法单独选择某个应用。应用不使用麦克风。

识别引擎接收音频。结合本地识别和云端翻译时，云端翻译服务会收到文本、上下文和术语表。请检查两个接收地址。密钥与配置、地址、协议和认证方式绑定。本地服务器也可能将数据转发到外部。

## 数据存储在哪里？

应用不保存音频。历史记录保存在本机，未经加密。你可以关闭历史记录。密钥存放在 Credential Manager、Keychain 或 Secret Service 中。默认开启历史记录。

EN → RU 演示不会调用 API 或保存历史记录。实时翻译的数据处理方式取决于你在各服务商的账户设置。如需关闭历史记录，请在开始前取消勾选 **在本机保存历史记录**。点击 **保存设置** 保存。删除会话不会删除已导出的文件。

## 用户配置与更新

更新前请从系统托盘退出。不要同时用同一份用户配置运行两个版本。应用沿用 Interview Translator 的路径和密钥命名空间。若要更改目录，请将 `BABELHACK_DATA_DIR` 或旧变量 `INTERVIEW_TRANSLATOR_DATA_DIR` 设为绝对路径。系统密钥存储位置保持不变。

| 操作系统 | `config.json` · `sessions/` · `app.log` · `models/` |
| --- | --- |
| Windows | `%APPDATA%\interview-translator` |
| macOS | `~/Library/Application Support/interview-translator` |
| Linux | `$XDG_CONFIG_HOME/interview-translator` / `~/.config/interview-translator` |

[安装 · SHA256SUMS.txt](PLATFORMS.md) · [系统托盘](TRAY.md)

## 依赖项检查

`npm audit` · [audit-rust-dependencies.py](../../scripts/audit-rust-dependencies.py) · [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md) · [测试与审计](AUDIT.md)

---

[Русский](../ru/SECURITY.md) · [English](../en/SECURITY.md) · [Українська](../uk/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [Français](../fr/SECURITY.md) · [Español](../es/SECURITY.md) · [Português](../pt/SECURITY.md) · [Italiano](../it/SECURITY.md) · [Nederlands](../nl/SECURITY.md) · [Polski](../pl/SECURITY.md) · [Română](../ro/SECURITY.md) · [日本語](../ja/SECURITY.md) · [한국어](../ko/SECURITY.md) · **中文**
