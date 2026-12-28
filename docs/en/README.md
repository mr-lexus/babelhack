# Babel Hack · Subtitles for videos and calls

[Русский](../ru/README.md) · **English** · [Українська](../uk/README.md) · [Deutsch](../de/README.md) · [Français](../fr/README.md) · [Español](../es/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [Nederlands](../nl/README.md) · [Polski](../pl/README.md) · [Română](../ro/README.md) · [日本語](../ja/README.md) · [한국어](../ko/README.md) · [中文](../zh/README.md)

Babel Hack transcribes speech from your computer’s audio output and shows the translation in a separate window above your apps.

**[Download](https://github.com/mr-lexus/babelhack/releases/latest)** · [Audio demo](https://mr-lexus.github.io/babelhack/en.html) · [Installation · Windows, macOS, Linux](PLATFORMS.md) · [Security](SECURITY.md)

Settings offer 14 languages. Recognition depends on the Deepgram model. The desktop interface is currently in Russian. Live translation requires your own Deepgram and OpenAI API keys. Each service bills separately. A ChatGPT subscription does not cover API usage.

## Getting started

1. Install the build for your system. Select “Демо” to try a sample without API keys. Select **Завершить** to close the demo, even after the last phrase.
2. Open “Настройки” and add your Deepgram and OpenAI keys. Select your languages and playback device.
3. Select **Сохранить настройки** to save. Language, model, device and history changes take effect in the next session.
4. Return to **Живой перевод**, play a video and select **Начать перевод**.
5. **Пауза** pauses capture. Phrases already received may still appear. Select **Завершить** to end the session.

![Subtitles for videos and calls](../images/babelhack-demo.png)

## Using subtitles

- Use **Окно субтитров** to show or hide subtitles. Ctrl+Alt+T on Windows and X11 or ⌘⌥T on macOS also work. On Wayland, use the button.
- Drag the top bar to move the window or the lower right corner to resize it. In settings, **Вернуть окно в центр** resets the size and centers the window. On Wayland, the compositor controls placement.
- In **Настройки**, adjust the subtitle font, add glossary terms or change models. The defaults are Deepgram `nova-3` and OpenAI `gpt-4.1-mini`.
- Search the original text and translation. Export the session as TXT, Markdown or JSON.
- No text? Check the audio meter and player volume. Verify the spoken language and API keys in settings. Open **Диагностика подключения** to see latency, queued phrases and dropped audio packets.

**What can Babel Hack hear?** All audio on the selected output, including notifications. It cannot isolate a single app. The microphone stays off.

**Why do subtitles change?** Recognition improves as more speech arrives. Latency depends on phrase length and the network. Translations can contain errors.

**Can I use it offline?** Live translation requires a connection to Deepgram and OpenAI. The demo and saved history work offline.

**Where is my data stored?** The app does not save audio. It stores unencrypted history locally. You can turn off history. Keys are kept in Credential Manager, Keychain or Secret Service.

[System tray](TRAY.md) · [Discussions · Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Report a bug](CONTRIBUTING.md)

## Development

- [Contributing](CONTRIBUTING.md) · [Architecture](ARCHITECTURE.md) · [Streaming translation](LIVE_TRANSLATION.md)
- [Project website](WEBSITE.md) · [Publishing a release](RELEASING.md) · [GitHub Actions](https://github.com/mr-lexus/babelhack/actions/workflows/desktop.yml)

## Project history

- [Changelog](CHANGELOG.md) · [0.8.0](releases/0.8.0.md) · [0.7.0](releases/0.7.0.md)
- [Tests and audits](AUDIT.md) · [Product comparison](COMPETITORS.md) · [Synchronization archive](legacy/README.md)

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE) · [Babel Hack](../../README.md)
