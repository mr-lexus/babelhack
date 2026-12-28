# Cronologia delle verifiche di Babel Hack

[← Documentazione](README.md)

I risultati riguardano le build esaminate. Consulta [GitHub Actions](https://github.com/mr-lexus/babelhack/actions) per le verifiche recenti e l’[architettura](ARCHITECTURE.md) per il funzionamento attuale.

## Correzioni della versione 0.8.0

- Un errore di lettura del profilo blocca la scrittura anche quando si sposta una finestra. Si crea un profilo solo se il file è assente.
- Un errore definitivo del riconoscimento libera il dispositivo audio. Dopo una disconnessione, il testo non tradotto rimane dopo le frasi precedenti e l’avviso resta visibile.
- Eliminare l’ultima sessione svuota entrambe le finestre. La ricerca include l’archivio. Una nuova frase aggiorna un solo riepilogo senza rileggere la cartella.
- L’area di notifica ed entrambe le finestre indicano la fine della demo. Playwright usa la porta 1422, Vite e Tauri la 1430.

### Windows x64 · 20 dicembre 2026

Le build web e di debug per desktop sono riuscite. Sono stati superati 41 test Rust, 32 test Playwright (Chromium, WebKit, axe) e i controlli di Clippy, rustfmt e Prettier. Su un profilo isolato sono stati verificati manualmente le due finestre, i comandi della demo, la ricerca, l’annullamento dell’eliminazione e l’uscita.

Sono stati saltati sette test di integrazione. Restavano da verificare gli scenari completi di WebView2 CDP e dell’area di notifica, l’eliminazione effettiva dell’ultima voce nell’app, i programmi di installazione, macOS e Linux.

## Dipendenze

Per la versione 0.7.0 e la verifica successiva, `npm audit` non ha segnalato problemi. OSV ha controllato ogni volta 609 pacchetti del registro. Gli avvisi di fine manutenzione sono passati da sei (`proc-macro-error`, `unic-*` (5)) a dieci (con l’aggiunta di `chrono`, `zbus_names`, `zvariant`, `zvariant_derive`). Lo [script](../../scripts/audit-rust-dependencies.py) esclude la copia locale di [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md) con la correzione di [RUSTSEC-2024-0429](https://rustsec.org/advisories/RUSTSEC-2024-0429.html).

Dopo aver modificato Cargo.lock su Windows, esegui `cargo tree --locked --manifest-path src-tauri/Cargo.toml -p cpal --depth 1`. Con `cpal 0.18.1` funzionavano insieme `windows` e `windows-core` alla versione 0.62.2. L’abbinamento con `windows-core` 0.61.2 causava E0277 ed E0599.

## Versione 0.2 · 3 ottobre 2026

Una coda FIFO limitata conservava le frasi definitive, ripetizioni incluse. La sessione aveva otto secondi per terminare. In caso di errore di traduzione rimaneva l’originale. Le chiavi venivano migrate singolarmente. L’aggiornamento di rustls da 0.23.43 a 0.23.45 ha risolto [RUSTSEC-2026-0285](https://rustsec.org/advisories/RUSTSEC-2026-0285.html).

Superati 29 test Rust, tre integrazioni separate e sette test Playwright. Sono stati generati EXE e NSIS per Windows x64. Un breve campione sintetico ha confermato solo la connessione alle API. Il rapporto citava anche [RUSTSEC-2024-0370](https://rustsec.org/advisories/RUSTSEC-2024-0370.html) e [RUSTSEC-2025-0100](https://rustsec.org/advisories/RUSTSEC-2025-0100.html).

[OpenAI](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-5.2) · [Deepgram](https://developers.deepgram.com/reference/speech-to-text/listen-streaming) · [CloseStream](https://developers.deepgram.com/docs/close-stream) · [KeepAlive](https://developers.deepgram.com/docs/audio-keep-alive)

[Rapporto completo in russo](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/AUDIT.md)

---

[Русский](../ru/AUDIT.md) · [English](../en/AUDIT.md) · [Українська](../uk/AUDIT.md) · [Deutsch](../de/AUDIT.md) · [Français](../fr/AUDIT.md) · [Español](../es/AUDIT.md) · [Português](../pt/AUDIT.md) · **Italiano** · [Nederlands](../nl/AUDIT.md) · [Polski](../pl/AUDIT.md) · [Română](../ro/AUDIT.md) · [日本語](../ja/AUDIT.md) · [한국어](../ko/AUDIT.md) · [中文](../zh/AUDIT.md)
