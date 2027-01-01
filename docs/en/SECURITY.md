# Security · Babel Hack

[← Documentation](README.md)

**[Report a vulnerability privately](https://github.com/mr-lexus/babelhack/security/advisories/new)**

Include the version, reproduction steps and potential impact. If the form is unavailable, ask for a private channel in [Issues](https://github.com/mr-lexus/babelhack/issues/new/choose) without disclosing details. Keep keys, profiles and conversations private. Fixes ship in new releases of the current 0.x line.

## What can Babel Hack hear?

Babel Hack captures all audio on the selected output, including notifications. It cannot isolate a single app. The microphone stays off.

- The selected recognizer receives audio. The translator receives each phrase, previous context, glossary and any applicable draft. With local recognition and cloud translation, text leaves the computer.
- Remote connections require HTTPS or WSS. HTTP and WS are limited to the local computer. A local server or gateway can forward data elsewhere. Check its routing and billing settings.
- Each key is bound to the profile, protocol, endpoint and authentication scheme. Re-enter the key if you change the destination. Keep credentials, query parameters and fragments out of the URL. **Test** sends test data before you save settings.
- The app never switches providers automatically on failure. Prepare both engines and local models in advance for offline use.

## Where is my data stored?

The app does not save audio. It stores unencrypted history locally. You can turn off history. Keys are kept in Credential Manager, Keychain or Secret Service. History is on by default.

The EN → RU demo makes no API calls and saves no history. Live data processing depends on your provider accounts. To disable history, clear **Save history on this computer** before starting. Select **Save settings**. Deleting a session leaves exported files intact.

The app downloads catalog models from Hugging Face over HTTPS and verifies file size and SHA-256. It saves paths to imported files in `models/registry.json` and checks their headers and sizes. Choose trusted sources for engines and imported models. Deleting a profile leaves model files intact.

## Profile and upgrades

Quit via the tray before upgrading. Never run two versions on one profile. The profile paths and credential namespace from Interview Translator still work. Set an absolute path in `BABELHACK_DATA_DIR` or the older `INTERVIEW_TRANSLATOR_DATA_DIR` to move the storage location. The OS key store stays the same.

| Operating system | `config.json` · `sessions/` · `app.log` · `models/` |
| --- | --- |
| Windows | `%APPDATA%\interview-translator` |
| macOS | `~/Library/Application Support/interview-translator` |
| Linux | `$XDG_CONFIG_HOME/interview-translator` / `~/.config/interview-translator` |

[Installation · SHA256SUMS.txt](PLATFORMS.md) · [System tray](TRAY.md)

## Dependency checks

`npm audit` · [audit-rust-dependencies.py](../../scripts/audit-rust-dependencies.py) · [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md) · [Tests and audits](AUDIT.md)

---

[Русский](../ru/SECURITY.md) · **English** · [Українська](../uk/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [Français](../fr/SECURITY.md) · [Español](../es/SECURITY.md) · [Português](../pt/SECURITY.md) · [Italiano](../it/SECURITY.md) · [Nederlands](../nl/SECURITY.md) · [Polski](../pl/SECURITY.md) · [Română](../ro/SECURITY.md) · [日本語](../ja/SECURITY.md) · [한국어](../ko/SECURITY.md) · [中文](../zh/SECURITY.md)
