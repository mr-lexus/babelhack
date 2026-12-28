# Securitate · Babel Hack

[← Documentație](README.md)

**[Raportează o vulnerabilitate în privat](https://github.com/mr-lexus/babelhack/security/advisories/new)**

Include versiunea, pașii de reproducere și impactul posibil. Dacă formularul nu este disponibil, cere un canal privat în [Issues](https://github.com/mr-lexus/babelhack/issues/new/choose) fără să publici detalii. Nu publica chei, profiluri sau conversații. Remedierile apar în noile versiuni din seria curentă 0.x.

## Ce aude Babel Hack?

Tot sunetul de la ieșirea aleasă, inclusiv notificările. Nu se poate izola o singură aplicație. Microfonul nu este folosit. Deepgram primește sunetul prin WebSocket și trimite textul pe măsură ce persoana vorbește. OpenAI traduce frazele ținând cont de replicile anterioare și de glosarul tău.

## Unde sunt stocate datele mele?

Aplicația nu salvează sunetul. Istoricul este stocat local, fără criptare. Poți dezactiva salvarea. Cheile sunt în Credential Manager, Keychain sau Secret Service. Istoricul este activat implicit.

Demonstrația EN → RU nu apelează API-urile și nu salvează istoricul. În direct, prelucrarea depinde de conturile tale la furnizori. Debifează **Сохранять историю на компьютере** înainte de pornire pentru a dezactiva istoricul. Apasă **Сохранить настройки** pentru a salva. Ștergerea sesiunii păstrează fișierele exportate.

## Profil și actualizări

Închide aplicația din zona de notificare înainte de actualizare. Nu porni două versiuni cu același profil. Căile și spațiul de nume al cheilor din Interview Translator se păstrează. Setează o cale absolută în `BABELHACK_DATA_DIR` sau în variabila veche `INTERVIEW_TRANSLATOR_DATA_DIR` pentru a schimba dosarul. Depozitul de chei rămâne același.

| Sistem de operare | `config.json` · `sessions/` · `app.log` |
| --- | --- |
| Windows | `%APPDATA%\interview-translator` |
| macOS | `~/Library/Application Support/interview-translator` |
| Linux | `$XDG_CONFIG_HOME/interview-translator` / `~/.config/interview-translator` |

[Instalare · SHA256SUMS.txt](PLATFORMS.md) · [Zona de notificare](TRAY.md)

## Verificarea dependențelor

`npm audit` · [audit-rust-dependencies.py](../../scripts/audit-rust-dependencies.py) · [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md) · [Teste și audituri](AUDIT.md)

---

[Русский](../ru/SECURITY.md) · [English](../en/SECURITY.md) · [Українська](../uk/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [Français](../fr/SECURITY.md) · [Español](../es/SECURITY.md) · [Português](../pt/SECURITY.md) · [Italiano](../it/SECURITY.md) · [Nederlands](../nl/SECURITY.md) · [Polski](../pl/SECURITY.md) · **Română** · [日本語](../ja/SECURITY.md) · [한국어](../ko/SECURITY.md) · [中文](../zh/SECURITY.md)
