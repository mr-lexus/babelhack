# Babel Hack · Legendas para vídeos e chamadas

[Русский](../ru/README.md) · [English](../en/README.md) · [Українська](../uk/README.md) · [Deutsch](../de/README.md) · [Français](../fr/README.md) · [Español](../es/README.md) · **Português** · [Italiano](../it/README.md) · [Nederlands](../nl/README.md) · [Polski](../pl/README.md) · [Română](../ro/README.md) · [日本語](../ja/README.md) · [한국어](../ko/README.md) · [中文](../zh/README.md)

O Babel Hack transcreve a fala na saída de áudio do computador e exibe a tradução em uma janela sobre os outros aplicativos.

**[Baixar](https://github.com/mr-lexus/babelhack/releases/latest)** · [Exemplo de áudio](https://mr-lexus.github.io/babelhack/pt.html) · [Instalação · Windows, macOS, Linux](PLATFORMS.md) · [Segurança](SECURITY.md)

Você pode escolher entre 14 idiomas para reconhecimento de fala e tradução. Os pares disponíveis dependem dos modelos escolhidos.

Abra **Configurações → Idioma da interface** e escolha um dos 14 idiomas. O aplicativo mantém a escolha após a reinicialização sem alterar os idiomas de reconhecimento e tradução.

> Se a interface estiver em russo · **Настройки → Язык интерфейса → Português → Сохранить настройки**

## Primeiros passos

1. Instale a versão para o seu sistema. Clique em «Demonstração» para ver um exemplo sem chaves de API. Clique em **Encerrar** para encerrar a demonstração, mesmo depois da última frase.
2. Abra **Configurações** e selecione os idiomas e a saída de áudio. Escolha um perfil para **Reconhecimento de fala** e outro para **Tradução de texto**.
3. Clique em **Salvar configurações** para salvar. As alterações nos idiomas de reconhecimento e tradução, no modelo, no dispositivo e no histórico valem a partir da próxima sessão.
4. Volte para **Tradução ao vivo**, reproduza um vídeo e clique em **Iniciar tradução**.
5. **Pausar** interrompe a captura. Frases já recebidas ainda podem aparecer. Clique em **Encerrar** para encerrar.

![Legendas para vídeos e chamadas](../images/babelhack-demo.png)

## Conexões

Escolha um modelo de perfil em **+ Adicionar**. Para um serviço na nuvem, abra **Opções** e informe a URL completa do método, o modelo e sua chave de API (BYOK). Se o servidor dispensar autenticação, escolha **Sem chave**. Teste cada perfil com **Verificar**. O serviço pode cobrar pelo teste.

Para iniciar modelos locais pelo aplicativo, instale o [Babel Hack Engines](PLATFORMS.md#babel-hack-engines). Adicione **Whisper no computador** e **Tradução no computador**. Baixe os modelos ou selecione **Meu arquivo** (Whisper GGML para fala e GGUF para texto). A CPU pode gerar atrasos. A GPU exige uma compilação compatível.

O reconhecedor recebe o áudio. No modo híbrido com reconhecimento local, o tradutor na nuvem recebe o texto, o contexto e o glossário. Verifique os dois destinos. A chave fica vinculada ao perfil, endereço, protocolo e método de autenticação. Um servidor local também pode encaminhar dados.

## Como usar as legendas

- O botão **Janela de legendas** mostra ou oculta as legendas. Você também pode usar Ctrl+Alt+T no Windows e no X11 ou ⌘⌥T no macOS. No Wayland, use o botão.
- Arraste a barra superior para mover a janela ou o canto inferior direito para redimensioná-la. Nas configurações, **Centralizar janela** restaura o tamanho inicial e centraliza a janela. No Wayland, o compositor define a posição.
- Em **Configurações**, ajuste a fonte das legendas, adicione termos ao glossário e escolha os modelos. Os modelos padrão são Deepgram `nova-3` e OpenAI `gpt-4.1-mini`.
- Pesquise no original e na tradução. Exporte a sessão em TXT, Markdown ou JSON.
- O texto não aparece? Confira o indicador de áudio e o volume do reprodutor. Verifique o idioma falado e os dois perfis nas configurações. Abra **Diagnóstico da conexão** para ver a latência, as frases na fila e os pacotes de áudio perdidos.

**O que o Babel Hack escuta?** Todo o áudio da saída selecionada, inclusive notificações. Não é possível isolar um aplicativo. O microfone não é usado.

**Por que o texto muda?** A transcrição é ajustada durante a fala. O atraso depende da duração da frase e da rede. A tradução pode conter erros.

**Posso usar sem internet?** Sim, depois de instalar os dois modelos e os mecanismos locais, desde que os servidores usados funcionem sem a nuvem. A demonstração e o histórico também funcionam offline.

**Onde ficam meus dados?** O aplicativo não salva o áudio. O histórico fica no computador sem criptografia. Você pode desativá-lo. As chaves ficam no Credential Manager, Keychain ou Secret Service.

[Bandeja do sistema](TRAY.md) · [Fórum · Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Relatar um erro](CONTRIBUTING.md)

## Desenvolvimento

- [Como contribuir](CONTRIBUTING.md) · [Arquitetura](ARCHITECTURE.md) · [Tradução em tempo real](LIVE_TRANSLATION.md)
- [Site do projeto](WEBSITE.md) · [Publicar uma versão](RELEASING.md) · [GitHub Actions](https://github.com/mr-lexus/babelhack/actions/workflows/desktop.yml)

## Histórico do projeto

- [Registro de alterações](CHANGELOG.md) · [0.9.0](releases/0.9.0.md) · [0.8.0](releases/0.8.0.md) · [0.7.0](releases/0.7.0.md)
- [Testes e auditorias](AUDIT.md) · [Comparação de produtos](COMPETITORS.md) · [Arquivo de sincronização](legacy/README.md)

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE) · [Babel Hack](../../README.md)
