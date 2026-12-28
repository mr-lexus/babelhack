# Babel Hack · Sous-titres pour vidéos et appels

[Русский](../ru/README.md) · [English](../en/README.md) · [Українська](../uk/README.md) · [Deutsch](../de/README.md) · **Français** · [Español](../es/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [Nederlands](../nl/README.md) · [Polski](../pl/README.md) · [Română](../ro/README.md) · [日本語](../ja/README.md) · [한국어](../ko/README.md) · [中文](../zh/README.md)

Babel Hack transcrit la parole depuis la sortie audio de l’ordinateur et affiche la traduction dans une fenêtre au-dessus des applications.

**[Télécharger](https://github.com/mr-lexus/babelhack/releases/latest)** · [Démo audio](https://mr-lexus.github.io/babelhack/fr.html) · [Installation · Windows, macOS, Linux](PLATFORMS.md) · [Sécurité](SECURITY.md)

Les paramètres proposent 14 langues. La reconnaissance dépend du modèle Deepgram. L’interface de l’application est actuellement en russe. La traduction en direct nécessite vos propres clés API Deepgram et OpenAI. Chaque service facture son utilisation. L’abonnement ChatGPT ne couvre pas les frais d’API.

## Premiers pas

1. Installez la version adaptée à votre système. Cliquez sur « Демо » pour un exemple sans clé API. Cliquez sur **Завершить** pour quitter la démo, même après la dernière phrase.
2. Dans « Настройки », ajoutez vos clés Deepgram et OpenAI. Sélectionnez les langues et le périphérique de lecture.
3. Cliquez sur **Сохранить настройки** pour enregistrer. Les changements de langue, de modèle, de périphérique et d’historique s’appliquent à la session suivante.
4. Revenez à **Живой перевод**, lancez une vidéo et cliquez sur **Начать перевод**.
5. **Пауза** suspend la capture. Les phrases déjà reçues peuvent encore apparaître. Cliquez sur **Завершить** pour terminer.

![Sous-titres pour vidéos et appels](../images/babelhack-demo.png)

## Utiliser les sous-titres

- Le bouton **Окно субтитров** affiche ou masque les sous-titres. Vous pouvez aussi utiliser Ctrl+Alt+T sous Windows et X11 ou ⌘⌥T sous macOS. Sous Wayland, utilisez le bouton.
- Déplacez la fenêtre par la barre supérieure et redimensionnez-la par le coin inférieur droit. Dans les paramètres, **Вернуть окно в центр** rétablit la taille initiale et recentre la fenêtre. Sous Wayland, le compositeur détermine sa position.
- Dans **Настройки**, réglez la police des sous-titres, ajoutez des termes au glossaire et choisissez les modèles. Par défaut, l’application utilise Deepgram `nova-3` et OpenAI `gpt-4.1-mini`.
- Recherchez dans l’original et la traduction. Exportez la session en TXT, Markdown ou JSON.
- Aucun texte ? Vérifiez le niveau sonore et le volume du lecteur. Contrôlez la langue parlée et les clés API dans les paramètres. Ouvrez **Диагностика подключения** pour consulter la latence, les phrases en attente et les paquets audio perdus.

**Qu’entend Babel Hack ?** Tout le son de la sortie choisie, notifications comprises. Impossible d’isoler une application. Le micro n’est pas utilisé.

**Pourquoi le texte change-t-il ?** La transcription se précise au fil de la parole. Le délai dépend de la longueur des phrases et du réseau. La traduction peut contenir des erreurs.

**Peut-on travailler hors ligne ?** La traduction en direct nécessite une connexion à Deepgram et OpenAI. La démo et l’historique enregistré restent disponibles hors ligne.

**Où sont stockées mes données ?** L’application ne conserve pas le son. L’historique est stocké localement sans chiffrement. Vous pouvez désactiver son enregistrement. Les clés sont dans Credential Manager, Keychain ou Secret Service.

[Zone de notification](TRAY.md) · [Forum · Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Signaler un problème](CONTRIBUTING.md)

## Développement

- [Contribuer](CONTRIBUTING.md) · [Architecture](ARCHITECTURE.md) · [Traduction en continu](LIVE_TRANSLATION.md)
- [Site du projet](WEBSITE.md) · [Publier une version](RELEASING.md) · [GitHub Actions](https://github.com/mr-lexus/babelhack/actions/workflows/desktop.yml)

## Historique du projet

- [Journal des modifications](CHANGELOG.md) · [0.8.0](releases/0.8.0.md) · [0.7.0](releases/0.7.0.md)
- [Tests et audits](AUDIT.md) · [Comparatif des solutions](COMPETITORS.md) · [Archives de la synchronisation](legacy/README.md)

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE) · [Babel Hack](../../README.md)
