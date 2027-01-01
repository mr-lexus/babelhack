# Architecture de Babel Hack

[← Documentation](README.md)

Sous Tauri 2, le code Rust gère une seule session. La fenêtre principale et celle des sous-titres reçoivent son état par messages typés. Elles utilisent React 18, TypeScript et Vite.

Chaque session utilise deux profils. Deepgram et Vosk renvoient du texte en continu. Whisper et Audio Transcriptions traitent des segments. L’application lance les moteurs locaux choisis avant la capture audio.

```text
WASAPI / CoreAudio Process Tap / PulseAudio monitor
  → PCM (mono, 16 kHz, 50 × 40 ms) → Deepgram | Vosk | Whisper | Audio Transcriptions
  → TranscriptReconciler → FIFO (32) + watch (1)
  → Chat Completions (SSE | JSON) → Runtime
  → session-state / history-changed → React
```

| Code | Points à vérifier |
| --- | --- |
| [audio.rs](../../src-tauri/src/audio.rs) · [macos_tap.rs](../../src-tauri/src/macos_tap.rs) · [platform.rs](../../src-tauri/src/platform.rs) | La capture suit l’identifiant de la sortie choisie. Linux utilise le moniteur PulseAudio ou PipeWire associé. Sous macOS, CoreAudio ne capte que la lecture, même avec un micro-casque. Une sortie absente déclenche une erreur. |
| [recognition.rs](../../src-tauri/src/recognition.rs) · [dg.rs](../../src-tauri/src/dg.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) | Le client dispose de 15 s pour se connecter à Deepgram et de 2 s pour envoyer un message. Après 3 s d’inactivité, il envoie `KeepAlive`. Il attend 2 à 16 s après un échec temporaire. Le huitième échec consécutif arrête la reconnaissance. Le son perdu est irrécupérable. |
| [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) | Une requête s’exécute à la fois. Jusqu’à 32 passages confirmés attendent dans l’ordre. Seul le dernier brouillon est retenu. Une file pleine arrête la reconnaissance et signale le passage original. Après 10 000 passages, ouvrez une nouvelle session. |
| [runtime.rs](../../src-tauri/src/runtime.rs) · [session-store.ts](../../src/session-store.ts) · [Overlay.tsx](../../src/Overlay.tsx) | Chaque fenêtre s’abonne aux événements avant de lire l’état et rejette les anciennes versions. Une vérification toutes les 600 ms dans la fenêtre principale et toutes les 2 s dans les sous-titres récupère les mises à jour manquées. Des identifiants stables et des références partagées permettent à React d’ignorer les lignes inchangées. |

## Cycle de vie et stockage

`AppState` détient la `Session` active et le `Runtime` partagé. La pause libère le périphérique et laisse les traductions en attente se terminer. La reprise rouvre la même sortie. L’arrêt libère la sortie et envoie `CloseStream` (Deepgram). La reconnaissance et la traduction disposent de 8 s au total. Les tâches restantes sont ensuite annulées et les entrées incomplètes signalées.

L’application écrit les réglages et l’historique dans un fichier temporaire, le synchronise puis le renomme. Sans `config.json`, elle utilise les valeurs par défaut. Une erreur de lecture bloque le démarrage de la session et protège le profil contre l’écrasement. Chaque ancienne clé reste en place jusqu’à son transfert au coffre du système. `sessions/<id>.json` est en clair. Les sessions sans sauvegarde et la démo restent en mémoire. Aucun son n’est écrit sur disque.

[providers.rs](../../src-tauri/src/providers.rs) · [engines.rs](../../src-tauri/src/engines.rs) · [model_files.rs](../../src-tauri/src/model_files.rs) · [Connection.tsx](../../src/Connection.tsx) · [ModelPicker.tsx](../../src/ModelPicker.tsx)

[lib.rs](../../src-tauri/src/lib.rs) · [history.rs](../../src-tauri/src/history.rs) · [config.rs](../../src-tauri/src/config.rs) · [secure.rs](../../src-tauri/src/secure.rs) · [metrics.rs](../../src-tauri/src/metrics.rs)

[api.ts](../../src/api.ts) · [App.tsx](../../src/App.tsx) · [Settings.tsx](../../src/Settings.tsx) · [hooks.ts](../../src/hooks.ts) · [Transcript.tsx](../../src/Transcript.tsx) · [export.ts](../../src/export.ts)

[Formation des sous-titres en direct](LIVE_TRANSLATION.md) · [Icône de la zone de notification](TRAY.md)

---

[Русский](../ru/ARCHITECTURE.md) · [English](../en/ARCHITECTURE.md) · [Українська](../uk/ARCHITECTURE.md) · [Deutsch](../de/ARCHITECTURE.md) · **Français** · [Español](../es/ARCHITECTURE.md) · [Português](../pt/ARCHITECTURE.md) · [Italiano](../it/ARCHITECTURE.md) · [Nederlands](../nl/ARCHITECTURE.md) · [Polski](../pl/ARCHITECTURE.md) · [Română](../ro/ARCHITECTURE.md) · [日本語](../ja/ARCHITECTURE.md) · [한국어](../ko/ARCHITECTURE.md) · [中文](../zh/ARCHITECTURE.md)
