# Babel Hack · Sous-titres pour vidéos et appels

[Русский](../ru/README.md) · [English](../en/README.md) · [Українська](../uk/README.md) · [Deutsch](../de/README.md) · **Français** · [Español](../es/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [Nederlands](../nl/README.md) · [Polski](../pl/README.md) · [Română](../ro/README.md) · [日本語](../ja/README.md) · [한국어](../ko/README.md) · [中文](../zh/README.md)

Babel Hack transcrit la parole depuis la sortie audio de l’ordinateur et affiche la traduction dans une fenêtre au-dessus des applications.

**[Télécharger](https://github.com/mr-lexus/babelhack/releases/latest)** · [Démo audio](https://mr-lexus.github.io/babelhack/fr.html) · [Installation · Windows, macOS, Linux](PLATFORMS.md) · [Sécurité](SECURITY.md)

Vous avez le choix entre 14 langues pour la reconnaissance vocale et la traduction. Les paires disponibles dépendent des modèles choisis.

Ouvrez **Paramètres → Langue de l’interface** pour choisir parmi 14 langues. Ce choix persiste après le redémarrage et ne modifie pas les langues de reconnaissance et de traduction.

> Si l’interface est en russe · **Настройки → Язык интерфейса → Français → Сохранить настройки**

## Premiers pas

1. Installez la version adaptée à votre système. Cliquez sur « Démo » pour un exemple sans clé API. Cliquez sur **Terminer** pour quitter la démo, même après la dernière phrase.
2. Ouvrez **Paramètres** et choisissez les langues et la sortie audio. Sélectionnez un profil pour **Reconnaissance vocale** et un pour **Traduction de texte**.
3. Cliquez sur **Enregistrer les paramètres** pour enregistrer. Les modifications des langues de reconnaissance et de traduction, du modèle, du périphérique et de l’historique s’appliquent à la session suivante.
4. Revenez à **Traduction en direct**, lancez une vidéo et cliquez sur **Démarrer la traduction**.
5. **Pause** suspend la capture. Les phrases déjà reçues peuvent encore apparaître. Cliquez sur **Terminer** pour terminer.

![Sous-titres pour vidéos et appels](../images/babelhack-demo.png)

## Connexions

Choisissez un modèle de profil via **+ Ajouter**. Pour un service cloud, ouvrez **Options** et indiquez l’URL complète du point d’accès, le modèle et votre clé API (BYOK). Pour un serveur sans authentification, choisissez **Sans clé**. Testez chaque profil avec **Vérifier**. Le service peut facturer ce test.

Pour que l’application lance les modèles locaux, installez [Babel Hack Engines](PLATFORMS.md#babel-hack-engines). Ajoutez **Whisper sur cet ordinateur** et **Traduction sur cet ordinateur**. Téléchargez les modèles ou utilisez **Mon fichier** (Whisper GGML pour la parole, GGUF pour le texte). Le processeur peut introduire un retard. L’accélération GPU exige une version compatible.

Le moteur de reconnaissance reçoit le son. En mode hybride avec reconnaissance locale, le service de traduction distant reçoit le texte, le contexte et le glossaire. Vérifiez les deux destinations. La clé est liée au profil, à l’adresse, au protocole et au mode d’authentification. Un serveur local peut aussi transmettre des données.

## Utiliser les sous-titres

- Le bouton **Fenêtre des sous-titres** affiche ou masque les sous-titres. Vous pouvez aussi utiliser Ctrl+Alt+T sous Windows et X11 ou ⌘⌥T sous macOS. Sous Wayland, utilisez le bouton.
- Déplacez la fenêtre par la barre supérieure et redimensionnez-la par le coin inférieur droit. Dans les paramètres, **Recentrer la fenêtre** rétablit la taille initiale et recentre la fenêtre. Sous Wayland, le compositeur détermine sa position.
- Dans **Paramètres**, réglez la police des sous-titres, ajoutez des termes au glossaire et choisissez les modèles. Par défaut, l’application utilise Deepgram `nova-3` et OpenAI `gpt-4.1-mini`.
- Recherchez dans l’original et la traduction. Exportez la session en TXT, Markdown ou JSON.
- Aucun texte ? Vérifiez le niveau sonore et le volume du lecteur. Contrôlez la langue parlée et les deux profils dans les paramètres. Ouvrez **Diagnostic de connexion** pour consulter la latence, les phrases en attente et les paquets audio perdus.

**Qu’entend Babel Hack ?** Tout le son de la sortie choisie, notifications comprises. Impossible d’isoler une application. Le micro n’est pas utilisé.

**Pourquoi le texte change-t-il ?** La transcription se précise au fil de la parole. Le délai dépend de la longueur des phrases et du réseau. La traduction peut contenir des erreurs.

**Peut-on travailler hors ligne ?** Oui, si les deux modèles et moteurs sont déjà installés et si vos serveurs fonctionnent sans le cloud. La démo et l’historique restent disponibles hors ligne.

**Où sont stockées mes données ?** L’application ne conserve pas le son. L’historique est stocké localement sans chiffrement. Vous pouvez désactiver son enregistrement. Les clés sont dans Credential Manager, Keychain ou Secret Service.

[Zone de notification](TRAY.md) · [Forum · Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Signaler un problème](CONTRIBUTING.md)

## Développement

- [Contribuer](CONTRIBUTING.md) · [Architecture](ARCHITECTURE.md) · [Traduction en continu](LIVE_TRANSLATION.md)
- [Site du projet](WEBSITE.md) · [Publier une version](RELEASING.md) · [GitHub Actions](https://github.com/mr-lexus/babelhack/actions/workflows/desktop.yml)

## Historique du projet

- [Journal des modifications](CHANGELOG.md) · [0.9.0](releases/0.9.0.md) · [0.8.0](releases/0.8.0.md) · [0.7.0](releases/0.7.0.md)
- [Tests et audits](AUDIT.md) · [Comparatif des solutions](COMPETITORS.md) · [Archives de la synchronisation](legacy/README.md)

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE) · [Babel Hack](../../README.md)
