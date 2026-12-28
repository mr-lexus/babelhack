# Historique des audits de Babel Hack

[← Documentation](README.md)

Les résultats concernent les versions examinées. Consultez [GitHub Actions](https://github.com/mr-lexus/babelhack/actions) pour les dernières vérifications et l’[architecture](ARCHITECTURE.md) pour le fonctionnement actuel.

## Correctifs de la version 0.8.0

- Toute erreur de lecture du profil bloque les écritures, même lors du déplacement d’une fenêtre. Seule l’absence du fichier permet de créer un profil.
- Un échec définitif de la reconnaissance libère le périphérique audio. Après une déconnexion, le texte non traduit reste après les phrases précédentes et l’avertissement demeure visible.
- La suppression de la dernière session vide les deux fenêtres. La recherche couvre les archives. Chaque nouvelle phrase actualise un seul résumé sans relire le dossier.
- Le menu de notification et les deux fenêtres indiquent la fin de la démo. Playwright utilise le port 1422, Vite et Tauri le port 1430.

### Windows x64 · 20 décembre 2026

Les compilations web et de débogage de l’application ont abouti. Les 41 tests Rust, les 32 tests Playwright (Chromium, WebKit, axe), Clippy, rustfmt et Prettier ont réussi. Les essais manuels sur un profil isolé ont couvert les deux fenêtres, les commandes de la démo, la recherche, l’annulation de la suppression et la fermeture.

Sept tests d’intégration ont été ignorés. Les scénarios complets de WebView2 CDP et du menu de notification, la suppression effective de la dernière entrée dans l’application, les installateurs, macOS et Linux restaient à vérifier.

## Dépendances

Pour la version 0.7.0 et le contrôle suivant, `npm audit` n’a rien signalé. OSV a vérifié 609 paquets du registre à chaque passage. Les avis de fin de maintenance sont passés de six (`proc-macro-error`, `unic-*` (5)) à dix (avec `chrono`, `zbus_names`, `zvariant`, `zvariant_derive`). Le [script](../../scripts/audit-rust-dependencies.py) exclut la version locale de [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md) corrigée pour [RUSTSEC-2024-0429](https://rustsec.org/advisories/RUSTSEC-2024-0429.html).

Après toute modification de Cargo.lock sous Windows, exécutez `cargo tree --locked --manifest-path src-tauri/Cargo.toml -p cpal --depth 1`. Avec `cpal 0.18.1`, `windows` et `windows-core` fonctionnaient ensemble en version 0.62.2. L’association avec `windows-core` 0.61.2 provoquait E0277 et E0599.

## Version 0.2 · 3 octobre 2026

Une file FIFO bornée conservait les phrases définitives, répétitions comprises. La session disposait de huit secondes pour se terminer. En cas d’erreur de traduction, le texte source restait disponible. Les clés migraient séparément. La mise à jour de rustls de 0.23.43 à 0.23.45 a corrigé [RUSTSEC-2026-0285](https://rustsec.org/advisories/RUSTSEC-2026-0285.html).

29 tests Rust, trois intégrations distinctes et sept tests Playwright ont réussi. Les paquets EXE et NSIS pour Windows x64 ont été produits. Un bref extrait synthétique a seulement validé la connexion aux API. Le rapport mentionnait aussi [RUSTSEC-2024-0370](https://rustsec.org/advisories/RUSTSEC-2024-0370.html) et [RUSTSEC-2025-0100](https://rustsec.org/advisories/RUSTSEC-2025-0100.html).

[OpenAI](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-5.2) · [Deepgram](https://developers.deepgram.com/reference/speech-to-text/listen-streaming) · [CloseStream](https://developers.deepgram.com/docs/close-stream) · [KeepAlive](https://developers.deepgram.com/docs/audio-keep-alive)

[Rapport complet en russe](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/AUDIT.md)

---

[Русский](../ru/AUDIT.md) · [English](../en/AUDIT.md) · [Українська](../uk/AUDIT.md) · [Deutsch](../de/AUDIT.md) · **Français** · [Español](../es/AUDIT.md) · [Português](../pt/AUDIT.md) · [Italiano](../it/AUDIT.md) · [Nederlands](../nl/AUDIT.md) · [Polski](../pl/AUDIT.md) · [Română](../ro/AUDIT.md) · [日本語](../ja/AUDIT.md) · [한국어](../ko/AUDIT.md) · [中文](../zh/AUDIT.md)
