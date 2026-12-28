# Pourquoi Babel Hack garde les deux langues à l’écran

[← Documentation](README.md)

Le 3 octobre 2026, l’équipe a étudié la documentation des fournisseurs pour la version 0.2. Elle n’a ni comparé les prix ni mesuré indépendamment la précision ou la latence.

| Produit | Fonctions documentées | Choix pour Babel Hack |
| --- | --- | --- |
| [Maestra](https://live.maestra.ai/transcribe/) | Sous-titres en direct, traduction, glossaire et résumés | Réunir les deux langues dans une fenêtre et proposer une démo |
| [Wordly](https://www.wordly.ai/translation-software) | Sous-titres, fenêtre superposée, [glossaires](https://help.wordly.ai/creating-glossaries) et transcriptions | Personnaliser les sous-titres et enregistrer le résultat |
| [Notta](https://support.notta.ai/hc/en-us/articles/45649026891419-What-is-included-in-each-Notta-plan) | Transcription bilingue, recherche, notes et export | Rechercher dans les conversations et exporter en TXT, Markdown ou JSON |

## Périmètre de l’application

Chacun utilise ses propres clés API. L’historique reste local. Aucun compte Babel Hack supplémentaire n’est nécessaire.

L’affichage immédiat du texte provisoire et la traduction dans l’ordre des phrases terminées visaient à limiter le scintillement, les omissions et les coûts. Les [brouillons de traduction](LIVE_TRANSLATION.md) sont venus ensuite.

Le glossaire guide la traduction d’OpenAI. Il ne sert pas à entraîner Deepgram et ne garantit aucune formulation précise.

Cette version excluait le partage en ligne, les résumés, les assistants de calendrier, le doublage, l’identification des locuteurs, le microphone et les modèles hors ligne.

---

[Русский](../ru/COMPETITORS.md) · [English](../en/COMPETITORS.md) · [Українська](../uk/COMPETITORS.md) · [Deutsch](../de/COMPETITORS.md) · **Français** · [Español](../es/COMPETITORS.md) · [Português](../pt/COMPETITORS.md) · [Italiano](../it/COMPETITORS.md) · [Nederlands](../nl/COMPETITORS.md) · [Polski](../pl/COMPETITORS.md) · [Română](../ro/COMPETITORS.md) · [日本語](../ja/COMPETITORS.md) · [한국어](../ko/COMPETITORS.md) · [中文](../zh/COMPETITORS.md)
