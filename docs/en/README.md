# Babel Hack · Subtitles for videos and calls

[Русский](../ru/README.md) · **English** · [Українська](../uk/README.md) · [Deutsch](../de/README.md) · [Français](../fr/README.md) · [Español](../es/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [Nederlands](../nl/README.md) · [Polski](../pl/README.md) · [Română](../ro/README.md) · [日本語](../ja/README.md) · [한국어](../ko/README.md) · [中文](../zh/README.md)

Babel Hack transcribes speech from your computer’s audio output and shows the translation in a separate window above your apps.

**[Download](https://github.com/mr-lexus/babelhack/releases/latest)** · [Audio demo](https://mr-lexus.github.io/babelhack/en.html) · [Installation · Windows, macOS, Linux](PLATFORMS.md) · [Security](SECURITY.md)

Choose separate providers for recognition and translation. Both language lists include 14 languages. Supported pairs depend on the models you select.

Open **Settings → Interface language** to choose one of 14 languages. The app remembers your choice after a restart and keeps your speech and translation languages unchanged.

> If the interface is in Russian · **Настройки → Язык интерфейса → English → Сохранить настройки**

## Getting started

1. Install the build for your system. Select “Demo” to try a sample without API keys. Select **End** to close the demo, even after the last phrase.
2. Open **Settings** and select your languages and playback device. Set up the two profiles below.
3. Select **Save settings**. Changes to speech and translation languages, models, devices and history settings take effect in the next session.
4. Return to **Live translation**, play a video and select **Start translation**.
5. **Pause** suspends capture. Phrases already received may still appear. When you finish, select **End**.

![Subtitles for videos and calls](../images/babelhack-demo.png)

## Connections

| Mode | Speech recognition | Text translation |
| --- | --- | --- |
| Cloud | Deepgram or a compatible Audio Transcriptions service | OpenAI, OpenRouter or another Chat Completions server |
| Hybrid | Whisper running locally | A cloud translator receives text, context and glossary terms |
| Local | Whisper on your computer or a local Vosk server | A local translation engine or an Ollama model running locally |

1. Open **Settings → Connections**. Select a profile for **Speech recognition** and one for **Text translation**. Use **+ Add** to create a profile from a template.
2. Open **Options**. Enter the complete endpoint URL, including its path. For example, Ollama uses `http://127.0.0.1:11434/v1/chat/completions`. Enter the installed model name. Vosk and whisper.cpp servers select the model on the server.
3. Under **Authentication**, choose the authentication scheme your server expects. To bring your own key (BYOK), enter the key for that service or gateway. Options include `Bearer`, `Token`, `X-API-Key` and **No key**. Each profile can have its own key.
4. Select **Test** for each profile. The app sends synthetic audio or a short test phrase. Cloud providers may bill these requests. Check the audio and text destinations, then select **Save settings**.

Check protocol compatibility. For example, Audio Transcriptions must accept a WAV file in `multipart/form-data` and return JSON with a `text` field. For Chat Completions, choose **Streaming (SSE)** for streaming or **Full phrase (JSON)** for a complete response. Other formats require a compatible gateway or a separate adapter.

## Running your own models

1. Install [Babel Hack Engines](PLATFORMS.md#babel-hack-engines) for your system and processor. If you already run a separate Vosk, whisper.cpp or Ollama server, choose its template without this package.
2. To start both engines from the app, add **Local Whisper** and **Local translation**. Select **Download** for a catalog model or import your own file. Use Whisper GGML for speech and an instruction-tuned GGUF model compatible with llama.cpp for text.
3. [Whisper Base](https://huggingface.co/ggerganov/whisper.cpp) and [Qwen2.5 1.5B Instruct Q4_K_M](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF) are small starting options. The files take about 148 MB and 1.12 GB respectively. Both models run together and require additional memory.
4. Choose **Processor (CPU)** or **Graphics card (GPU)**. GPU acceleration needs a compatible engine build. Loading the models and processing speech take time. If processing the two-second test clip takes longer than two seconds, try a smaller model or a faster server.

To remove a downloaded file, end the session, select a different profile or model and save the settings. **Forget path** removes the reference to an imported file and leaves the original intact.

## Using subtitles

- Use **Caption window** to show or hide subtitles. Ctrl+Alt+T on Windows and X11 or ⌘⌥T on macOS also work. On Wayland, use the button.
- Drag the top bar to move the window or the lower right corner to resize it. In settings, **Center window** resets the size and centers the window. On Wayland, the compositor controls placement.
- In **Settings**, adjust the subtitle font, add glossary terms or change models. The defaults are Deepgram `nova-3` and OpenAI `gpt-4.1-mini`.
- Search the original text and translation. Export the session as TXT, Markdown or JSON.
- No text? Check the audio meter and player volume. Verify the spoken language and both profiles in settings. Open **Connection diagnostics** to see latency, queued phrases and dropped audio packets.

**What can Babel Hack hear?** All audio on the selected output, including notifications. It cannot isolate a single app. The microphone stays off.

**Why do subtitles change?** Recognition improves as more speech arrives. Latency depends on phrase length and the network. Translations can contain errors.

**Can I use it offline?** Prepare both local models before going offline. Verify that any local servers also work without cloud services. The demo and saved history work offline too.

**Where is my data stored?** The app does not save audio. It stores unencrypted history locally. You can turn off history. Keys are kept in Credential Manager, Keychain or Secret Service.

[System tray](TRAY.md) · [Discussions · Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Report a bug](CONTRIBUTING.md)

## Development

- [Contributing](CONTRIBUTING.md) · [Architecture](ARCHITECTURE.md) · [Streaming translation](LIVE_TRANSLATION.md)
- [Project website](WEBSITE.md) · [Publishing a release](RELEASING.md) · [GitHub Actions](https://github.com/mr-lexus/babelhack/actions/workflows/desktop.yml)

## Project history

- [Changelog](CHANGELOG.md) · [0.9.0](releases/0.9.0.md) · [0.8.0](releases/0.8.0.md) · [0.7.0](releases/0.7.0.md)
- [Tests and audits](AUDIT.md) · [Product comparison](COMPETITORS.md) · [Synchronization archive](legacy/README.md)

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE) · [Babel Hack](../../README.md)
