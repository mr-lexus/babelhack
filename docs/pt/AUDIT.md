# Histórico de auditorias do Babel Hack

[← Documentação](README.md)

Os resultados se referem às compilações avaliadas. Consulte o [GitHub Actions](https://github.com/mr-lexus/babelhack/actions) para ver as verificações recentes e a [arquitetura](ARCHITECTURE.md) para entender o funcionamento atual.

## Correções da versão 0.8.0

- Se a leitura do perfil falhar, o aplicativo bloqueia a gravação mesmo ao mover uma janela. Só cria um perfil quando o arquivo não existe.
- Uma falha definitiva do reconhecimento libera o dispositivo de áudio. Após uma desconexão, o texto sem tradução permanece depois das frases anteriores e o aviso continua visível.
- Excluir a última sessão limpa as duas janelas. A busca inclui o arquivo de sessões. Cada nova frase atualiza apenas um resumo sem reler a pasta.
- A bandeja e as duas janelas indicam o fim da demonstração. O Playwright usa a porta 1422, enquanto o Vite e o Tauri usam a 1430.

### Windows x64 · 20 de dezembro de 2026

A interface web e a versão de depuração para desktop foram compiladas com sucesso. Passaram 41 testes de Rust, 32 de Playwright (Chromium, WebKit, axe), Clippy, rustfmt e Prettier. Em um perfil isolado, a equipe verificou manualmente as duas janelas, os controles da demonstração, a busca, o cancelamento da exclusão e a saída.

Sete testes de integração foram ignorados. Ficaram pendentes os cenários completos do WebView2 CDP e da bandeja, a exclusão efetiva do último registro no aplicativo, os instaladores, o macOS e o Linux.

## Dependências

Na versão 0.7.0 e na revisão seguinte, `npm audit` não apontou problemas. O OSV verificou 609 pacotes do registro a cada execução. Os avisos de fim de manutenção passaram de seis (`proc-macro-error`, `unic-*` (5)) para dez (incluindo também `chrono`, `zbus_names`, `zvariant`, `zvariant_derive`). O [script](../../scripts/audit-rust-dependencies.py) exclui a versão local da [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md) com a correção de [RUSTSEC-2024-0429](https://rustsec.org/advisories/RUSTSEC-2024-0429.html).

Depois de alterar o Cargo.lock no Windows, execute `cargo tree --locked --manifest-path src-tauri/Cargo.toml -p cpal --depth 1`. Com `cpal 0.18.1`, `windows` e `windows-core` funcionaram juntos na versão 0.62.2. A combinação com `windows-core` 0.61.2 gerava E0277 e E0599.

## Versão 0.2 · 3 de outubro de 2026

Uma fila FIFO limitada preservava as frases definitivas, inclusive repetições. A sessão tinha oito segundos para encerrar. Em caso de erro na tradução, o original permanecia disponível. Cada chave era migrada separadamente. A atualização do rustls de 0.23.43 para 0.23.45 corrigiu [RUSTSEC-2026-0285](https://rustsec.org/advisories/RUSTSEC-2026-0285.html).

Passaram 29 testes de Rust, três integrações separadas e sete testes de Playwright. A equipe gerou EXE e NSIS para Windows x64. Uma amostra sintética curta confirmou apenas a conexão com as APIs. O relatório também registrou [RUSTSEC-2024-0370](https://rustsec.org/advisories/RUSTSEC-2024-0370.html) e [RUSTSEC-2025-0100](https://rustsec.org/advisories/RUSTSEC-2025-0100.html).

[OpenAI](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-5.2) · [Deepgram](https://developers.deepgram.com/reference/speech-to-text/listen-streaming) · [CloseStream](https://developers.deepgram.com/docs/close-stream) · [KeepAlive](https://developers.deepgram.com/docs/audio-keep-alive)

[Relatório completo em russo](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/AUDIT.md)

---

[Русский](../ru/AUDIT.md) · [English](../en/AUDIT.md) · [Українська](../uk/AUDIT.md) · [Deutsch](../de/AUDIT.md) · [Français](../fr/AUDIT.md) · [Español](../es/AUDIT.md) · **Português** · [Italiano](../it/AUDIT.md) · [Nederlands](../nl/AUDIT.md) · [Polski](../pl/AUDIT.md) · [Română](../ro/AUDIT.md) · [日本語](../ja/AUDIT.md) · [한국어](../ko/AUDIT.md) · [中文](../zh/AUDIT.md)
