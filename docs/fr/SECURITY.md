# Sécurité · Babel Hack

[← Documentation](README.md)

**[Signaler une faille en privé](https://github.com/mr-lexus/babelhack/security/advisories/new)**

Indiquez la version, les étapes de reproduction et les conséquences possibles. Si le formulaire est indisponible, demandez un canal privé dans [Issues](https://github.com/mr-lexus/babelhack/issues/new/choose) sans publier de détails. Gardez vos clés, votre profil et vos conversations confidentiels. Les correctifs paraissent dans les nouvelles versions de la série 0.x en cours.

## Qu’entend Babel Hack ?

Tout le son de la sortie choisie, notifications comprises. Impossible d’isoler une application. Le micro n’est pas utilisé. Deepgram reçoit le son via WebSocket et renvoie le texte au fil de la parole. OpenAI traduit chaque phrase en tenant compte des échanges précédents et de votre glossaire.

## Où sont stockées mes données ?

L’application ne conserve pas le son. L’historique est stocké localement sans chiffrement. Vous pouvez désactiver son enregistrement. Les clés sont dans Credential Manager, Keychain ou Secret Service. L’historique est activé par défaut.

La démo EN → RU ne fait aucun appel API et ne garde aucun historique. En direct, le traitement dépend de vos comptes chez les fournisseurs. Décochez **Сохранять историю на компьютере** avant de démarrer pour désactiver l’historique. Cliquez sur **Сохранить настройки** pour enregistrer. Supprimer une session laisse les fichiers exportés intacts.

## Profil et mises à jour

Quittez l’application via la zone de notification avant la mise à jour. Évitez de lancer deux versions avec le même profil. Les chemins et l’espace de noms des clés d’Interview Translator restent valides. Un chemin absolu dans `BABELHACK_DATA_DIR` ou l’ancienne variable `INTERVIEW_TRANSLATOR_DATA_DIR` change le dossier du profil. Le trousseau système reste le même.

| Système d’exploitation | `config.json` · `sessions/` · `app.log` |
| --- | --- |
| Windows | `%APPDATA%\interview-translator` |
| macOS | `~/Library/Application Support/interview-translator` |
| Linux | `$XDG_CONFIG_HOME/interview-translator` / `~/.config/interview-translator` |

[Installation · SHA256SUMS.txt](PLATFORMS.md) · [Zone de notification](TRAY.md)

## Vérification des dépendances

`npm audit` · [audit-rust-dependencies.py](../../scripts/audit-rust-dependencies.py) · [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md) · [Tests et audits](AUDIT.md)

---

[Русский](../ru/SECURITY.md) · [English](../en/SECURITY.md) · [Українська](../uk/SECURITY.md) · [Deutsch](../de/SECURITY.md) · **Français** · [Español](../es/SECURITY.md) · [Português](../pt/SECURITY.md) · [Italiano](../it/SECURITY.md) · [Nederlands](../nl/SECURITY.md) · [Polski](../pl/SECURITY.md) · [Română](../ro/SECURITY.md) · [日本語](../ja/SECURITY.md) · [한국어](../ko/SECURITY.md) · [中文](../zh/SECURITY.md)
