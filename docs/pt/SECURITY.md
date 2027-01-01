# Segurança · Babel Hack

[← Documentação](README.md)

**[Relatar uma vulnerabilidade em particular](https://github.com/mr-lexus/babelhack/security/advisories/new)**

Informe a versão, as etapas de reprodução e o possível impacto. Se o formulário estiver indisponível, peça um canal privado em [Issues](https://github.com/mr-lexus/babelhack/issues/new/choose) sem revelar detalhes. Não publique chaves, perfis nem conversas. As correções saem nas novas versões da série 0.x atual.

## O que o Babel Hack escuta?

Todo o áudio da saída selecionada, inclusive notificações. Não é possível isolar um aplicativo. O microfone não é usado.

O reconhecedor recebe o áudio. No modo híbrido com reconhecimento local, o tradutor na nuvem recebe o texto, o contexto e o glossário. Verifique os dois destinos. A chave fica vinculada ao perfil, endereço, protocolo e método de autenticação. Um servidor local também pode encaminhar dados.

## Onde ficam meus dados?

O aplicativo não salva o áudio. O histórico fica no computador sem criptografia. Você pode desativá-lo. As chaves ficam no Credential Manager, Keychain ou Secret Service. O histórico vem ativado por padrão.

A demonstração EN → RU não chama as APIs nem salva o histórico. Ao vivo, o processamento depende das suas contas nos provedores. Para desativar o histórico, desmarque **Salvar histórico no computador** antes de começar. Clique em **Salvar configurações** para salvar. Excluir uma sessão preserva os arquivos exportados.

## Perfil e atualizações

Saia pela bandeja do sistema antes de atualizar. Não execute duas versões com o mesmo perfil. Os caminhos e o espaço de nomes das chaves do Interview Translator foram mantidos. Para mudar de pasta, defina um caminho absoluto em `BABELHACK_DATA_DIR` ou na variável antiga `INTERVIEW_TRANSLATOR_DATA_DIR`. O armazenamento de chaves permanece o mesmo.

| Sistema operacional | `config.json` · `sessions/` · `app.log` · `models/` |
| --- | --- |
| Windows | `%APPDATA%\interview-translator` |
| macOS | `~/Library/Application Support/interview-translator` |
| Linux | `$XDG_CONFIG_HOME/interview-translator` / `~/.config/interview-translator` |

[Instalação · SHA256SUMS.txt](PLATFORMS.md) · [Bandeja do sistema](TRAY.md)

## Verificação de dependências

`npm audit` · [audit-rust-dependencies.py](../../scripts/audit-rust-dependencies.py) · [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md) · [Testes e auditorias](AUDIT.md)

---

[Русский](../ru/SECURITY.md) · [English](../en/SECURITY.md) · [Українська](../uk/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [Français](../fr/SECURITY.md) · [Español](../es/SECURITY.md) · **Português** · [Italiano](../it/SECURITY.md) · [Nederlands](../nl/SECURITY.md) · [Polski](../pl/SECURITY.md) · [Română](../ro/SECURITY.md) · [日本語](../ja/SECURITY.md) · [한국어](../ko/SECURITY.md) · [中文](../zh/SECURITY.md)
