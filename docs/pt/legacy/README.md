# Arquivo do Interview Translator

[← Documentação](../README.md)

Estas notas descrevem o antigo protótipo para Windows. A [arquitetura do Babel Hack](../ARCHITECTURE.md) explica a implementação atual.

## Por que as legendas podiam desaparecer

A WASAPI fornecia áudio mono de 16 kHz ao Deepgram. O agendador priorizava a revisão mais recente. Os trechos traduzidos pela OpenAI passavam por Rust e Tauri até chegar à janela sobreposta em React.

Uma revisão podia apagar o rascunho antes de `Done`. Eventos perdidos deixavam o texto desatualizado. A reconexão limpava o buffer de áudio. As linhas eram cortadas em 300 caracteres.

## Sete mudanças previstas e resultados registrados

1. Numerar os lotes de `Delta` com `seq` e conferir a quantidade ao receber `Done`. Avisos indicavam possíveis perdas.
2. Permitir 30 segundos para abrir o fluxo da OpenAI e 10 segundos entre trechos.
3. Ignorar rascunhos idênticos em `current` e preservar as correções finais.
4. Ocultar gradualmente a revisão anterior em 200 ms.
5. Agrupar tokens até atingir 50 caracteres ou uma quebra de linha. Enviar o restante ao concluir ou esgotar o prazo.
6. Sinalizar o encerramento. O plano previa cinco segundos de espera. O protótipo cancelava as tarefas após apenas 100 ms.
7. Consultar `get_overlay_state` a cada cinco segundos. A função provisória retornava `None` e não conseguia restaurar o texto.

O relatório deixou pendentes o encerramento coordenado, a recuperação do estado e os testes de carga. Hoje o Babel Hack obtém o estado com número de versão por meio de [`get_session_state`](../../../src/session-store.ts).

## Originais em russo com código

[Análise](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/ANALYSIS.md) · [Plano de implementação](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_PLAN.md) · [Relatório de resultados](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_COMPLETED.md)

---

[Русский](../../ru/legacy/README.md) · [English](../../en/legacy/README.md) · [Українська](../../uk/legacy/README.md) · [Deutsch](../../de/legacy/README.md) · [Français](../../fr/legacy/README.md) · [Español](../../es/legacy/README.md) · **Português** · [Italiano](../../it/legacy/README.md) · [Nederlands](../../nl/legacy/README.md) · [Polski](../../pl/legacy/README.md) · [Română](../../ro/legacy/README.md) · [日本語](../../ja/legacy/README.md) · [한국어](../../ko/legacy/README.md) · [中文](../../zh/legacy/README.md)
