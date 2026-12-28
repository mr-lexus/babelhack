# Why Babel Hack uses a bilingual transcript

[← Documentation](README.md)

On 3 October 2026 the team reviewed vendor documentation for version 0.2. It did not compare prices or independently measure accuracy or latency.

| Product | Documented features | Design choice |
| --- | --- | --- |
| [Maestra](https://live.maestra.ai/transcribe/) | Live captions, translation, glossary and summaries | Show both languages in one workspace and offer a demo |
| [Wordly](https://www.wordly.ai/translation-software) | Captions, overlay, [glossaries](https://help.wordly.ai/creating-glossaries) and transcripts | Let users customize captions and save results |
| [Notta](https://support.notta.ai/hc/en-us/articles/45649026891419-What-is-included-in-each-Notta-plan) | Bilingual transcription, search, notes and export | Search past conversations and export TXT, Markdown or JSON |

## Scope of the desktop app

Users bring their own API keys. History stays local. No separate Babel Hack account is required.

Showing partial recognition immediately and translating final phrases in order helped reduce flicker, avoid omissions and control costs. See [live translation](LIVE_TRANSLATION.md) for the later draft mechanism.

The glossary guides OpenAI translation. It cannot train Deepgram or force a specific wording.

Cloud sharing, summaries, calendar bots, dubbing, speaker identification, microphone input and offline models were outside this release.

---

[Русский](../ru/COMPETITORS.md) · **English** · [Українська](../uk/COMPETITORS.md) · [Deutsch](../de/COMPETITORS.md) · [Français](../fr/COMPETITORS.md) · [Español](../es/COMPETITORS.md) · [Português](../pt/COMPETITORS.md) · [Italiano](../it/COMPETITORS.md) · [Nederlands](../nl/COMPETITORS.md) · [Polski](../pl/COMPETITORS.md) · [Română](../ro/COMPETITORS.md) · [日本語](../ja/COMPETITORS.md) · [한국어](../ko/COMPETITORS.md) · [中文](../zh/COMPETITORS.md)
