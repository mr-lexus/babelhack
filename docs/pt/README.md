# Babel Hack · Legendas para vídeos e chamadas

[Русский](../ru/README.md) · [English](../en/README.md) · [Українська](../uk/README.md) · [Deutsch](../de/README.md) · [Français](../fr/README.md) · [Español](../es/README.md) · **Português** · [Italiano](../it/README.md) · [Nederlands](../nl/README.md) · [Polski](../pl/README.md) · [Română](../ro/README.md) · [日本語](../ja/README.md) · [한국어](../ko/README.md) · [中文](../zh/README.md)

O Babel Hack transcreve a fala na saída de áudio do computador e exibe a tradução em uma janela sobre os outros aplicativos.

**[Baixar](https://github.com/mr-lexus/babelhack/releases/latest)** · [Exemplo de áudio](https://mr-lexus.github.io/babelhack/pt.html) · [Instalação · Windows, macOS, Linux](PLATFORMS.md) · [Segurança](SECURITY.md)

Há 14 idiomas nas configurações. O reconhecimento depende do modelo da Deepgram. A interface do aplicativo está em russo. Para traduzir ao vivo, use suas próprias chaves de API da Deepgram e da OpenAI. Cada serviço cobra separadamente. A assinatura do ChatGPT não cobre o uso da API.

## Primeiros passos

1. Instale a versão para o seu sistema. Clique em «Демо» para ver um exemplo sem chaves de API. Clique em **Завершить** para encerrar a demonstração, mesmo depois da última frase.
2. Em «Настройки», adicione as chaves da Deepgram e da OpenAI. Escolha os idiomas e o dispositivo de reprodução.
3. Clique em **Сохранить настройки** para salvar. As alterações de idioma, modelo, dispositivo e histórico valem a partir da próxima sessão.
4. Volte para **Живой перевод**, reproduza um vídeo e clique em **Начать перевод**.
5. **Пауза** interrompe a captura. Frases já recebidas ainda podem aparecer. Clique em **Завершить** para encerrar.

![Legendas para vídeos e chamadas](../images/babelhack-demo.png)

## Como usar as legendas

- O botão **Окно субтитров** mostra ou oculta as legendas. Você também pode usar Ctrl+Alt+T no Windows e no X11 ou ⌘⌥T no macOS. No Wayland, use o botão.
- Arraste a barra superior para mover a janela ou o canto inferior direito para redimensioná-la. Nas configurações, **Вернуть окно в центр** restaura o tamanho inicial e centraliza a janela. No Wayland, o compositor define a posição.
- Em **Настройки**, ajuste a fonte das legendas, adicione termos ao glossário e escolha os modelos. Os modelos padrão são Deepgram `nova-3` e OpenAI `gpt-4.1-mini`.
- Pesquise no original e na tradução. Exporte a sessão em TXT, Markdown ou JSON.
- O texto não aparece? Confira o indicador de áudio e o volume do reprodutor. Verifique o idioma falado e as chaves de API nas configurações. Abra **Диагностика подключения** para ver a latência, as frases na fila e os pacotes de áudio perdidos.

**O que o Babel Hack escuta?** Todo o áudio da saída selecionada, inclusive notificações. Não é possível isolar um aplicativo. O microfone não é usado.

**Por que o texto muda?** A transcrição é ajustada durante a fala. O atraso depende da duração da frase e da rede. A tradução pode conter erros.

**Posso usar sem internet?** A tradução ao vivo exige conexão com a Deepgram e a OpenAI. A demonstração e o histórico salvo funcionam offline.

**Onde ficam meus dados?** O aplicativo não salva o áudio. O histórico fica no computador sem criptografia. Você pode desativá-lo. As chaves ficam no Credential Manager, Keychain ou Secret Service.

[Bandeja do sistema](TRAY.md) · [Fórum · Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Relatar um erro](CONTRIBUTING.md)

## Desenvolvimento

- [Como contribuir](CONTRIBUTING.md) · [Arquitetura](ARCHITECTURE.md) · [Tradução em tempo real](LIVE_TRANSLATION.md)
- [Site do projeto](WEBSITE.md) · [Publicar uma versão](RELEASING.md) · [GitHub Actions](https://github.com/mr-lexus/babelhack/actions/workflows/desktop.yml)

## Histórico do projeto

- [Registro de alterações](CHANGELOG.md) · [0.8.0](releases/0.8.0.md) · [0.7.0](releases/0.7.0.md)
- [Testes e auditorias](AUDIT.md) · [Comparação de produtos](COMPETITORS.md) · [Arquivo de sincronização](legacy/README.md)

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE) · [Babel Hack](../../README.md)
