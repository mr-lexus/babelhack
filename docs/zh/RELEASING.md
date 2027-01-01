# 发布桌面版

[← 文档](README.md)

在以下文件中使用相同的版本号。更新 `package-lock.json` 时，同时修改根级别和 `packages[""]` 中的版本。

[package.json](../../package.json) · [package-lock.json](../../package-lock.json) · [src-tauri/Cargo.toml](../../src-tauri/Cargo.toml) · [src-tauri/Cargo.lock](../../src-tauri/Cargo.lock) · [src-tauri/tauri.conf.json](../../src-tauri/tauri.conf.json)

更新日志，并为每种语言创建 `docs/<lang>/releases/<version>.md`。发布说明使用绝对链接。GitHub 发布草稿采用俄语文件。

```sh
node scripts/check-docs.mjs
```

执行检查，将更改合并到 `main`，然后手动启动工作流。

```sh
gh workflow run desktop.yml --ref main -f release=true
```

[Desktop builds](../../.github/workflows/desktop.yml) · 只有发布任务拥有仓库写入权限。该任务使用 `GITHUB_TOKEN`，需要在 `main` 上指定 `release=true` 并手动运行。拉取请求无法创建发布版本。

## 检查草稿

等待界面测试和五种原生构建全部完成。macOS 使用 `codesign` 检查完整性，使用 `lipo` 检查架构。应用采用临时签名，未经 Apple 公证。Windows 软件包没有 Authenticode 签名。切勿将签名密钥提交到 Git。

脚本收集软件包，检查版本、文件名和大小，然后生成 `SHA256SUMS.txt`。确认草稿中恰好有 17 个软件包和一个校验和文件。

12 × Babel Hack + 5 × [Babel Hack Engines](../../engines/README.md) + `SHA256SUMS.txt`

[scripts/package-engines.py](../../scripts/package-engines.py) · [scripts/collect-release.py](../../scripts/collect-release.py) · [scripts/verify-release.py](../../scripts/verify-release.py)

核对发布说明、通过测试的提交和 CI 结果。在可用设备上测试安装及演示。发布时将 `<version>` 替换为实际版本号。

```sh
gh release edit "v<version>" --draft=false --latest
```

修复问题时请使用新版本号。发布后再更新[网站](WEBSITE.md)。

---

[Русский](../ru/RELEASING.md) · [English](../en/RELEASING.md) · [Українська](../uk/RELEASING.md) · [Deutsch](../de/RELEASING.md) · [Français](../fr/RELEASING.md) · [Español](../es/RELEASING.md) · [Português](../pt/RELEASING.md) · [Italiano](../it/RELEASING.md) · [Nederlands](../nl/RELEASING.md) · [Polski](../pl/RELEASING.md) · [Română](../ro/RELEASING.md) · [日本語](../ja/RELEASING.md) · [한국어](../ko/RELEASING.md) · **中文**
