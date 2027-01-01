# Arquitetura do Babel Hack

[← Documentação](README.md)

No Tauri 2, o código Rust gerencia uma sessão por vez. A janela principal e a de legendas recebem o estado da sessão por mensagens tipadas. Ambas usam React 18, TypeScript e Vite.

Cada sessão usa dois perfis. Deepgram e Vosk enviam resultados contínuos. Whisper e Audio Transcriptions processam trechos. O aplicativo inicia os mecanismos locais escolhidos antes de capturar o áudio.

```text
WASAPI / CoreAudio Process Tap / PulseAudio monitor
  → PCM (mono, 16 kHz, 50 × 40 ms) → Deepgram | Vosk | Whisper | Audio Transcriptions
  → TranscriptReconciler → FIFO (32) + watch (1)
  → Chat Completions (SSE | JSON) → Runtime
  → session-state / history-changed → React
```

| Código | O que verificar |
| --- | --- |
| [audio.rs](../../src-tauri/src/audio.rs) · [macos_tap.rs](../../src-tauri/src/macos_tap.rs) · [platform.rs](../../src-tauri/src/platform.rs) | A captura segue o ID da saída selecionada. O Linux usa o monitor dessa saída no PulseAudio ou PipeWire. No macOS, o CoreAudio capta apenas a reprodução, mesmo em fones com microfone. Se a saída não estiver disponível, o aplicativo exibe um erro. |
| [recognition.rs](../../src-tauri/src/recognition.rs) · [dg.rs](../../src-tauri/src/dg.rs) · [transcript.rs](../../src-tauri/src/transcript.rs) | O cliente tem 15 s para se conectar ao Deepgram e 2 s para enviar mensagens. Após 3 s de inatividade, envia `KeepAlive`. Em caso de falha temporária, aguarda de 2 a 16 s. A oitava falha consecutiva encerra o reconhecimento. Não é possível recuperar o áudio perdido. |
| [coordinator.rs](../../src-tauri/src/coordinator.rs) · [translate.rs](../../src-tauri/src/translate.rs) | Há uma solicitação ativa por vez. Até 32 trechos confirmados aguardam em ordem. Só o rascunho mais recente é mantido. A fila cheia interrompe o reconhecimento e sinaliza o original. Após 10.000 trechos, inicie outra sessão. |
| [runtime.rs](../../src-tauri/src/runtime.rs) · [session-store.ts](../../src/session-store.ts) · [Overlay.tsx](../../src/Overlay.tsx) | Cada janela assina os eventos antes de consultar o estado e descarta versões antigas. A janela principal verifica o estado a cada 600 ms e a de legendas a cada 2 s para recuperar alterações perdidas. IDs estáveis e referências compartilhadas permitem que o React ignore linhas inalteradas. |

## Ciclo de vida da sessão e armazenamento

`AppState` mantém a `Session` ativa e o `Runtime` compartilhado. A pausa libera o dispositivo enquanto as traduções pendentes podem terminar. A retomada reabre a mesma saída. O encerramento libera o dispositivo e envia `CloseStream` (Deepgram). O reconhecimento e a tradução têm 8 s no total. As tarefas restantes são canceladas e os registros incompletos são sinalizados.

O aplicativo grava as configurações e o histórico em um arquivo temporário, sincroniza e renomeia o arquivo. Sem `config.json`, usa os valores padrão. Uma falha de leitura impede o início da sessão e protege o perfil contra sobrescrita. Cada chave antiga permanece até a migração bem-sucedida para o cofre do sistema. `sessions/<id>.json` fica sem criptografia. A demonstração e as sessões não salvas ficam na memória. O áudio não é gravado em disco.

[providers.rs](../../src-tauri/src/providers.rs) · [engines.rs](../../src-tauri/src/engines.rs) · [model_files.rs](../../src-tauri/src/model_files.rs) · [Connection.tsx](../../src/Connection.tsx) · [ModelPicker.tsx](../../src/ModelPicker.tsx)

[lib.rs](../../src-tauri/src/lib.rs) · [history.rs](../../src-tauri/src/history.rs) · [config.rs](../../src-tauri/src/config.rs) · [secure.rs](../../src-tauri/src/secure.rs) · [metrics.rs](../../src-tauri/src/metrics.rs)

[api.ts](../../src/api.ts) · [App.tsx](../../src/App.tsx) · [Settings.tsx](../../src/Settings.tsx) · [hooks.ts](../../src/hooks.ts) · [Transcript.tsx](../../src/Transcript.tsx) · [export.ts](../../src/export.ts)

[Como as legendas ao vivo são formadas](LIVE_TRANSLATION.md) · [Bandeja do sistema](TRAY.md)

---

[Русский](../ru/ARCHITECTURE.md) · [English](../en/ARCHITECTURE.md) · [Українська](../uk/ARCHITECTURE.md) · [Deutsch](../de/ARCHITECTURE.md) · [Français](../fr/ARCHITECTURE.md) · [Español](../es/ARCHITECTURE.md) · **Português** · [Italiano](../it/ARCHITECTURE.md) · [Nederlands](../nl/ARCHITECTURE.md) · [Polski](../pl/ARCHITECTURE.md) · [Română](../ro/ARCHITECTURE.md) · [日本語](../ja/ARCHITECTURE.md) · [한국어](../ko/ARCHITECTURE.md) · [中文](../zh/ARCHITECTURE.md)
