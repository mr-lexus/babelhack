# 系统托盘

[← 文档](README.md)

隐藏窗口后，会话和字幕继续运行，未保存的设置也会保留。在 Windows 上，左键单击图标可恢复窗口，右键单击可打开菜单。在 macOS 和 Linux 上，单击图标并选择 **Показать окно**（显示窗口）。菜单可以控制翻译、字幕和设置。只有用户发出指令后才会开始采集音频。

`close_to_tray` 在 Windows 和 macOS 上默认开启，在 Linux 上默认关闭。Linux 可能需要 AppIndicator 扩展。`minimize_to_tray` 单独设置，默认关闭。如果创建托盘图标失败，关闭和最小化操作会保持常规行为。在 macOS 上隐藏窗口时，程序坞图标也会隐藏。

演示结束后，选择 **Завершить сессию**（结束会话）。选择 **Выйти из приложения**（退出应用）或使用系统的退出命令，都会停止采集、等待进行中的任务，并在启用历史记录时保存记录。即使重复请求退出，也只执行一次退出流程。

## 验证

在 Windows 上仅使用独立的演示配置进行测试。设置 `NATIVE_TEST_PROFILE=1`，将 `NATIVE_TEST_PID` 设为测试进程的 ID。使用 PowerShell 7（`NATIVE_PWSH`）和端口为 `9224` 的 WebView2 CDP。运行 `node scripts/smoke-tray.mjs` 检查隐藏、恢复、暂停、设置和退出功能。macOS 和 Linux 需要在对应系统上验证。

[smoke-tray.mjs](../../scripts/smoke-tray.mjs) · [native-tray-menu.ps1](../../scripts/native-tray-menu.ps1)

[tray.rs](../../src-tauri/src/tray.rs) · [lib.rs](../../src-tauri/src/lib.rs) · [Tauri](https://v2.tauri.app/learn/system-tray/)

---

[Русский](../ru/TRAY.md) · [English](../en/TRAY.md) · [Українська](../uk/TRAY.md) · [Deutsch](../de/TRAY.md) · [Français](../fr/TRAY.md) · [Español](../es/TRAY.md) · [Português](../pt/TRAY.md) · [Italiano](../it/TRAY.md) · [Nederlands](../nl/TRAY.md) · [Polski](../pl/TRAY.md) · [Română](../ro/TRAY.md) · [日本語](../ja/TRAY.md) · [한국어](../ko/TRAY.md) · **中文**
