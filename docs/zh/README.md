# Babel Hack · 视频和通话的实时翻译字幕

[Русский](../ru/README.md) · [English](../en/README.md) · [Українська](../uk/README.md) · [Deutsch](../de/README.md) · [Français](../fr/README.md) · [Español](../es/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [Nederlands](../nl/README.md) · [Polski](../pl/README.md) · [Română](../ro/README.md) · [日本語](../ja/README.md) · [한국어](../ko/README.md) · **中文**

Babel Hack 识别电脑输出的语音，在其他应用上方的独立窗口中显示译文。

**[下载](https://github.com/mr-lexus/babelhack/releases/latest)** · [音频演示](https://mr-lexus.github.io/babelhack/zh.html) · [安装 · Windows, macOS, Linux](PLATFORMS.md) · [安全说明](SECURITY.md)

设置中有 14 种语言可选。语音识别取决于所选的 Deepgram 模型。桌面应用界面目前为俄语。 实时翻译需要你自己的 Deepgram 和 OpenAI API 密钥。两个服务分别计费。ChatGPT 订阅不包含 API 费用。

## 快速上手

1. 安装适合你系统的版本。点击「Демо」即可体验演示，无需 API 密钥。即使最后一句已经显示，也请点击 **Завершить** 结束演示。
2. 在「Настройки」中输入 Deepgram 和 OpenAI 密钥，选择语言和播放设备。
3. 点击 **Сохранить настройки** 保存。语言、模型、设备和历史记录设置从下次会话起生效。
4. 返回 **Живой перевод**，播放视频并点击 **Начать перевод**。
5. 点击 **Пауза** 暂停采集。此前收到的语句仍可能陆续显示。点击 **Завершить** 结束会话。

![视频和通话的实时翻译字幕](../images/babelhack-demo.png)

## 使用字幕

- 点击 **Окно субтитров** 可显示或隐藏字幕。在 Windows 和 X11 下也可以使用 Ctrl+Alt+T，在 macOS 下可以使用 ⌘⌥T。在 Wayland 下请使用按钮。
- 拖动顶部栏移动窗口，拖动右下角调整大小。在设置中点击 **Вернуть окно в центр** 可将窗口恢复到初始大小并居中。在 Wayland 下，窗口位置由合成器决定。
- 在 **Настройки** 中可以调整字幕字体、添加术语和选择模型。默认模型为 Deepgram `nova-3` 和 OpenAI `gpt-4.1-mini`。
- 可以搜索原文和译文，并将会话导出为 TXT、Markdown 或 JSON 文件。
- 没有文字？请检查音量指示器和播放器音量，并在设置中核对语音语言和 API 密钥。打开 **Диагностика подключения** 可查看延迟、排队的句子数和丢失的音频包数。

**Babel Hack 能听到什么？** 所选输出设备上的所有声音，包括通知音。无法单独选择某个应用。应用不使用麦克风。

**为什么字幕会变化？** 说话时，识别结果会不断修正。延迟取决于句子长度和网络状况。翻译可能有误。

**可以离线使用吗？** 实时翻译需要连接 Deepgram 和 OpenAI。演示和已保存的历史记录可以离线查看。

**数据存储在哪里？** 应用不保存音频。历史记录保存在本机，未经加密。你可以关闭历史记录。密钥存放在 Credential Manager、Keychain 或 Secret Service 中。

[系统托盘](TRAY.md) · [讨论区 · Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [报告问题](CONTRIBUTING.md)

## 开发

- [参与贡献](CONTRIBUTING.md) · [系统架构](ARCHITECTURE.md) · [流式翻译](LIVE_TRANSLATION.md)
- [项目网站](WEBSITE.md) · [发布版本](RELEASING.md) · [GitHub Actions](https://github.com/mr-lexus/babelhack/actions/workflows/desktop.yml)

## 项目历史

- [更新日志](CHANGELOG.md) · [0.8.0](releases/0.8.0.md) · [0.7.0](releases/0.7.0.md)
- [测试与审计](AUDIT.md) · [同类产品对比](COMPETITORS.md) · [同步机制存档](legacy/README.md)

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE) · [Babel Hack](../../README.md)
