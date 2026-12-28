# Babel Hack audit history

[← Documentation](README.md)

These results belong to the builds reviewed. See [GitHub Actions](https://github.com/mr-lexus/babelhack/actions) for recent runs and the [architecture](ARCHITECTURE.md) for current behavior.

## Changes for 0.8.0

- An unreadable profile blocks writes, even when moving a window. Only a missing file allows creation of a new profile.
- A terminal recognition error releases the audio device. After a disconnect, untranslated text stays behind earlier phrases and the connection warning remains visible.
- Deleting the last session clears both windows. Search covers saved sessions. New phrases update one summary without rescanning the directory.
- The tray and both windows show when the demo ends. Playwright uses port 1422, separate from Vite and Tauri on 1430.

### Windows x64 · 20 December 2026

The web and debug desktop builds passed, along with 41 Rust tests, 32 Playwright tests (Chromium, WebKit, axe), Clippy, rustfmt and Prettier. Manual checks in an isolated profile covered both windows, playback controls, search, cancelling deletion and quitting.

Seven integrations were skipped. The review did not cover full WebView2 CDP or tray scenarios, actual deletion of the last entry in the native UI, installers, macOS or Linux.

## Dependency checks

For 0.7.0 and the follow-up review, `npm audit` returned no findings. OSV checked 609 registry packages each time. Maintenance notices rose from six (`proc-macro-error`, `unic-*` (5)) to ten (also `chrono`, `zbus_names`, `zvariant`, `zvariant_derive`). The [scanner](../../scripts/audit-rust-dependencies.py) excludes the local [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md) patch for [RUSTSEC-2024-0429](https://rustsec.org/advisories/RUSTSEC-2024-0429.html).

After changing Cargo.lock on Windows, run `cargo tree --locked --manifest-path src-tauri/Cargo.toml -p cpal --depth 1`. With `cpal 0.18.1`, `windows` and `windows-core` worked together at 0.62.2. Mixing in `windows-core` 0.61.2 caused E0277 and E0599.

## 0.2 baseline · 3 October 2026

A bounded FIFO preserved final phrases, including repetitions. The session allowed eight seconds for shutdown. Translation failures kept the source. Keys migrated independently. Updating rustls from 0.23.43 to 0.23.45 addressed [RUSTSEC-2026-0285](https://rustsec.org/advisories/RUSTSEC-2026-0285.html).

29 Rust tests, three separate integrations and seven Playwright tests passed. Windows x64 EXE and NSIS builds succeeded. A short synthetic sample demonstrated API connectivity only. The review also tracked [RUSTSEC-2024-0370](https://rustsec.org/advisories/RUSTSEC-2024-0370.html) and [RUSTSEC-2025-0100](https://rustsec.org/advisories/RUSTSEC-2025-0100.html).

[OpenAI](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-5.2) · [Deepgram](https://developers.deepgram.com/reference/speech-to-text/listen-streaming) · [CloseStream](https://developers.deepgram.com/docs/close-stream) · [KeepAlive](https://developers.deepgram.com/docs/audio-keep-alive)

[Full report in Russian](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/AUDIT.md)

---

[Русский](../ru/AUDIT.md) · **English** · [Українська](../uk/AUDIT.md) · [Deutsch](../de/AUDIT.md) · [Français](../fr/AUDIT.md) · [Español](../es/AUDIT.md) · [Português](../pt/AUDIT.md) · [Italiano](../it/AUDIT.md) · [Nederlands](../nl/AUDIT.md) · [Polski](../pl/AUDIT.md) · [Română](../ro/AUDIT.md) · [日本語](../ja/AUDIT.md) · [한국어](../ko/AUDIT.md) · [中文](../zh/AUDIT.md)
