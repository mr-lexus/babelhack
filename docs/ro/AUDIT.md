# Istoricul auditurilor Babel Hack

[← Documentație](README.md)

Rezultatele se referă la versiunile evaluate. Consultă [GitHub Actions](https://github.com/mr-lexus/babelhack/actions) pentru verificările recente și [arhitectura](ARCHITECTURE.md) pentru funcționarea actuală.

## Remedieri pentru versiunea 0.8.0

- O eroare la citirea profilului blochează scrierea chiar și la mutarea unei ferestre. Aplicația creează un profil doar dacă fișierul lipsește.
- O eroare definitivă de recunoaștere eliberează dispozitivul audio. După deconectare, textul netradus rămâne după frazele anterioare, iar avertismentul rămâne vizibil.
- Ștergerea ultimei sesiuni golește ambele ferestre. Căutarea include arhiva. O frază nouă actualizează un singur rezumat fără recitirea directorului.
- Meniul din zona de notificare și ambele ferestre indică sfârșitul demonstrației. Playwright folosește portul 1422, iar Vite și Tauri folosesc 1430.

### Windows x64 · 20 decembrie 2026

Compilarea interfeței web și a versiunii de depanare pentru desktop a reușit. Au trecut 41 de teste Rust, 32 de teste Playwright (Chromium, WebKit, axe) și verificările Clippy, rustfmt și Prettier. Într-un profil separat s-au verificat manual ambele ferestre, comenzile demonstrației, căutarea, anularea ștergerii și ieșirea.

S-au omis șapte teste de integrare. Au rămas neverificate scenariile complete pentru WebView2 CDP și zona de notificare, ștergerea efectivă a ultimei înregistrări în aplicație, programele de instalare, macOS și Linux.

## Dependențe

Pentru 0.7.0 și la verificarea următoare, `npm audit` nu a semnalat probleme. OSV a verificat de fiecare dată 609 pachete din registru. Numărul notificărilor privind încetarea întreținerii a crescut de la șase (`proc-macro-error`, `unic-*` (5)) la zece (s-au adăugat `chrono`, `zbus_names`, `zvariant`, `zvariant_derive`). [Scriptul](../../scripts/audit-rust-dependencies.py) exclude copia locală [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md) cu remedierea pentru [RUSTSEC-2024-0429](https://rustsec.org/advisories/RUSTSEC-2024-0429.html).

După modificarea fișierului Cargo.lock în Windows, rulează `cargo tree --locked --manifest-path src-tauri/Cargo.toml -p cpal --depth 1`. Cu `cpal 0.18.1` au funcționat împreună `windows` și `windows-core` la versiunea 0.62.2. Combinația cu `windows-core` 0.61.2 provoca erorile E0277 și E0599.

## Versiunea 0.2 · 3 octombrie 2026

O coadă FIFO limitată păstra frazele definitive, inclusiv repetițiile. Sesiunea avea opt secunde pentru închidere. Dacă traducerea eșua, originalul rămânea disponibil. Cheile erau migrate separat. Actualizarea rustls de la 0.23.43 la 0.23.45 a remediat [RUSTSEC-2026-0285](https://rustsec.org/advisories/RUSTSEC-2026-0285.html).

Au trecut 29 de teste Rust, trei integrări separate și șapte teste Playwright. S-au generat EXE și NSIS pentru Windows x64. O mostră sintetică scurtă a confirmat doar conexiunea la API-uri. Raportul menționa și [RUSTSEC-2024-0370](https://rustsec.org/advisories/RUSTSEC-2024-0370.html) și [RUSTSEC-2025-0100](https://rustsec.org/advisories/RUSTSEC-2025-0100.html).

[OpenAI](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-5.2) · [Deepgram](https://developers.deepgram.com/reference/speech-to-text/listen-streaming) · [CloseStream](https://developers.deepgram.com/docs/close-stream) · [KeepAlive](https://developers.deepgram.com/docs/audio-keep-alive)

[Raport complet în rusă](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/AUDIT.md)

---

[Русский](../ru/AUDIT.md) · [English](../en/AUDIT.md) · [Українська](../uk/AUDIT.md) · [Deutsch](../de/AUDIT.md) · [Français](../fr/AUDIT.md) · [Español](../es/AUDIT.md) · [Português](../pt/AUDIT.md) · [Italiano](../it/AUDIT.md) · [Nederlands](../nl/AUDIT.md) · [Polski](../pl/AUDIT.md) · **Română** · [日本語](../ja/AUDIT.md) · [한국어](../ko/AUDIT.md) · [中文](../zh/AUDIT.md)
