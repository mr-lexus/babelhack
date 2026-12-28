# Interview Translator archive

[← Documentation](../README.md)

These notes describe the former Windows prototype. See the [Babel Hack architecture](../ARCHITECTURE.md) for current code.

## Where captions could disappear

WASAPI provided 16 kHz mono audio to Deepgram. A scheduler favored the latest transcript revision. OpenAI streamed translation fragments through Rust and Tauri to the React overlay.

A new revision could clear the old draft before `Done`. Lost events left stale text. Reconnecting discarded buffered audio. The overlay truncated lines beyond 300 characters.

## Seven planned changes and their reported results

1. Number `Delta` batches with `seq` and compare their count with `Done`. Warnings could reveal gaps.
2. Allow 30 seconds to open the OpenAI stream and 10 seconds between chunks.
3. Skip identical draft text in `current` while keeping final corrections.
4. Fade the previous revision over 200 ms.
5. Group tokens up to 50 characters or a newline. Send the remainder at completion or timeout.
6. Signal shutdown. The plan allowed five seconds, but the prototype waited only 100 ms before cancellation.
7. Poll `get_overlay_state` every five seconds. The stub returned `None`, so it could not restore text.

The report left shutdown coordination, snapshot recovery and stress tests open. Babel Hack now reads versioned snapshots through [`get_session_state`](../../../src/session-store.ts).

## Original documents with code in Russian

[Analysis](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/ANALYSIS.md) · [Implementation plan](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_PLAN.md) · [Progress report](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_COMPLETED.md)

---

[Русский](../../ru/legacy/README.md) · **English** · [Українська](../../uk/legacy/README.md) · [Deutsch](../../de/legacy/README.md) · [Français](../../fr/legacy/README.md) · [Español](../../es/legacy/README.md) · [Português](../../pt/legacy/README.md) · [Italiano](../../it/legacy/README.md) · [Nederlands](../../nl/legacy/README.md) · [Polski](../../pl/legacy/README.md) · [Română](../../ro/legacy/README.md) · [日本語](../../ja/legacy/README.md) · [한국어](../../ko/legacy/README.md) · [中文](../../zh/legacy/README.md)
