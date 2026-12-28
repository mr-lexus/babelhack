# Archives d’Interview Translator

[← Documentation](../README.md)

Ces notes concernent l’ancien prototype Windows. L’[architecture de Babel Hack](../ARCHITECTURE.md) décrit le code actuel.

## Pourquoi des sous-titres pouvaient disparaître

WASAPI fournissait à Deepgram un signal mono à 16 kHz. L’ordonnanceur privilégiait la dernière révision. Les fragments traduits par OpenAI passaient par Rust et Tauri avant d’atteindre la fenêtre React.

Une révision pouvait effacer le brouillon avant `Done`. Les événements perdus laissaient un texte obsolète. La reconnexion vidait le tampon audio. Les lignes étaient tronquées à 300 caractères.

## Sept mesures prévues et résultats consignés

1. Numéroter les lots `Delta` avec `seq` et vérifier leur nombre à réception de `Done`. Les avertissements signalaient les lacunes.
2. Accorder 30 secondes à l’ouverture du flux OpenAI et 10 secondes entre les fragments.
3. Ignorer les brouillons identiques dans `current` en conservant les corrections définitives.
4. Estomper la révision précédente en 200 ms.
5. Regrouper les jetons jusqu’à 50 caractères ou un saut de ligne. Envoyer le reste à la fin ou à l’expiration du délai.
6. Signaler l’arrêt. Le plan prévoyait cinq secondes d’attente. Le prototype annulait les tâches après seulement 100 ms.
7. Interroger `get_overlay_state` toutes les cinq secondes. La fonction provisoire renvoyait `None` et ne pouvait donc pas restaurer le texte.

Selon le rapport, l’arrêt coordonné, la restauration de l’état et les tests de charge restaient à terminer. Babel Hack lit désormais les instantanés versionnés via [`get_session_state`](../../../src/session-store.ts).

## Documents originaux en russe avec code

[Analyse](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/ANALYSIS.md) · [Plan de mise en œuvre](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_PLAN.md) · [Bilan](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_COMPLETED.md)

---

[Русский](../../ru/legacy/README.md) · [English](../../en/legacy/README.md) · [Українська](../../uk/legacy/README.md) · [Deutsch](../../de/legacy/README.md) · **Français** · [Español](../../es/legacy/README.md) · [Português](../../pt/legacy/README.md) · [Italiano](../../it/legacy/README.md) · [Nederlands](../../nl/legacy/README.md) · [Polski](../../pl/legacy/README.md) · [Română](../../ro/legacy/README.md) · [日本語](../../ja/legacy/README.md) · [한국어](../../ko/legacy/README.md) · [中文](../../zh/legacy/README.md)
