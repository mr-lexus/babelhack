# Prüfberichte zu Babel Hack

[← Dokumentation](README.md)

Die Ergebnisse beziehen sich auf die jeweils geprüften Builds. Aktuelle Testläufe stehen in [GitHub Actions](https://github.com/mr-lexus/babelhack/actions). Die [Architektur](ARCHITECTURE.md) beschreibt das heutige Verhalten.

## Korrekturen für 0.8.0

- Bei Lesefehlern bleibt das Profil schreibgeschützt, auch beim Verschieben eines Fensters. Ein neues Profil entsteht nur, wenn die Datei fehlt.
- Scheitert die Spracherkennung endgültig, gibt die App das Audiogerät frei. Nach einem Verbindungsabbruch bleibt unübersetzter Text hinter den vorigen Sätzen. Die Warnung bleibt sichtbar.
- Beim Löschen der letzten Sitzung werden beide Fenster geleert. Die Suche erfasst das Archiv. Neue Sätze aktualisieren nur eine Zusammenfassung, ohne das Verzeichnis neu einzulesen.
- Tray und beide Fenster zeigen das Ende der Demo an. Playwright nutzt Port 1422, Vite und Tauri nutzen 1430.

### Windows x64 · 20. Dezember 2026

Erfolgreich waren der Web- und der Desktop-Debug-Build, 41 Rust-Tests, 32 Playwright-Tests (Chromium, WebKit, axe), Clippy, rustfmt und Prettier. Die manuelle Prüfung in einem separaten Profil umfasste beide Fenster, die Demosteuerung, die Suche, den Abbruch des Löschens und das Beenden der App.

Sieben Integrationstests wurden übersprungen. Vollständige WebView2-CDP- und Tray-Szenarien, das tatsächliche Löschen des letzten Eintrags in der App, Installationspakete, macOS und Linux blieben ungeprüft.

## Abhängigkeiten

Bei 0.7.0 und der Folgeprüfung meldete `npm audit` keine Probleme. OSV prüfte jeweils 609 Registry-Pakete. Die Zahl der Hinweise auf eingestellte Wartung stieg von sechs (`proc-macro-error`, `unic-*` (5)) auf zehn (zusätzlich `chrono`, `zbus_names`, `zvariant`, `zvariant_derive`). Der [Scanner](../../scripts/audit-rust-dependencies.py) erfasst die lokale Version von [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md) mit der Korrektur für [RUSTSEC-2024-0429](https://rustsec.org/advisories/RUSTSEC-2024-0429.html) nicht.

Nach Änderungen an Cargo.lock unter Windows empfiehlt sich `cargo tree --locked --manifest-path src-tauri/Cargo.toml -p cpal --depth 1`. Mit `cpal 0.18.1` funktionierten `windows` und `windows-core` jeweils in Version 0.62.2. Die Kombination mit `windows-core` 0.61.2 führte zu E0277 und E0599.

## Version 0.2 · 3. Oktober 2026

Eine begrenzte FIFO-Warteschlange bewahrte abgeschlossene Sätze einschließlich Wiederholungen. Für das Sitzungsende blieben acht Sekunden. Bei Übersetzungsfehlern blieb der Ausgangstext erhalten. Schlüssel wurden einzeln übertragen. Das Update von rustls 0.23.43 auf 0.23.45 behob [RUSTSEC-2026-0285](https://rustsec.org/advisories/RUSTSEC-2026-0285.html).

29 Rust-Tests, drei separate Integrationstests und sieben Playwright-Tests bestanden. EXE und NSIS für Windows x64 ließen sich erstellen. Ein kurzes synthetisches Beispiel bestätigte nur die API-Verbindung. Der Bericht erfasste auch [RUSTSEC-2024-0370](https://rustsec.org/advisories/RUSTSEC-2024-0370.html) und [RUSTSEC-2025-0100](https://rustsec.org/advisories/RUSTSEC-2025-0100.html).

[OpenAI](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-5.2) · [Deepgram](https://developers.deepgram.com/reference/speech-to-text/listen-streaming) · [CloseStream](https://developers.deepgram.com/docs/close-stream) · [KeepAlive](https://developers.deepgram.com/docs/audio-keep-alive)

[Vollständiger Bericht auf Russisch](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/AUDIT.md)

---

[Русский](../ru/AUDIT.md) · [English](../en/AUDIT.md) · [Українська](../uk/AUDIT.md) · **Deutsch** · [Français](../fr/AUDIT.md) · [Español](../es/AUDIT.md) · [Português](../pt/AUDIT.md) · [Italiano](../it/AUDIT.md) · [Nederlands](../nl/AUDIT.md) · [Polski](../pl/AUDIT.md) · [Română](../ro/AUDIT.md) · [日本語](../ja/AUDIT.md) · [한국어](../ko/AUDIT.md) · [中文](../zh/AUDIT.md)
