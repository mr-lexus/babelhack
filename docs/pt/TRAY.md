# Bandeja do sistema

[← Documentação](README.md)

Ocultar a janela mantém a sessão, as legendas e as configurações não salvas. No Windows, clique com o botão esquerdo no ícone para restaurar a janela ou com o direito para abrir o menu. No macOS e Linux, clique no ícone e escolha **Показать окно** (mostrar janela). O menu controla a tradução, as legendas e as configurações. A captura só começa a pedido do usuário.

`close_to_tray` vem ativado no Windows e macOS e desativado no Linux. O Linux pode precisar de uma extensão AppIndicator. `minimize_to_tray` é independente e vem desativado. Se a criação do ícone falhar, fechar e minimizar funcionam normalmente. No macOS, o ícone do Dock também fica oculto.

Após a demonstração, escolha **Завершить сессию** (encerrar sessão). **Выйти из приложения** (sair do aplicativo) e o comando de saída do sistema interrompem a captura, aguardam as tarefas pendentes e salvam o histórico se a opção estiver ativada. Pedidos repetidos iniciam um único encerramento.

## Verificação

No Windows, use apenas um perfil de demonstração isolado. Defina `NATIVE_TEST_PROFILE=1` e atribua a `NATIVE_TEST_PID` o ID do processo de teste. Use PowerShell 7 (`NATIVE_PWSH`) e WebView2 CDP na porta `9224`. Execute `node scripts/smoke-tray.mjs` para verificar ocultação, restauração, pausa, configurações e saída. Teste o macOS e o Linux nos respectivos sistemas.

[smoke-tray.mjs](../../scripts/smoke-tray.mjs) · [native-tray-menu.ps1](../../scripts/native-tray-menu.ps1)

[tray.rs](../../src-tauri/src/tray.rs) · [lib.rs](../../src-tauri/src/lib.rs) · [Tauri](https://v2.tauri.app/learn/system-tray/)

---

[Русский](../ru/TRAY.md) · [English](../en/TRAY.md) · [Українська](../uk/TRAY.md) · [Deutsch](../de/TRAY.md) · [Français](../fr/TRAY.md) · [Español](../es/TRAY.md) · **Português** · [Italiano](../it/TRAY.md) · [Nederlands](../nl/TRAY.md) · [Polski](../pl/TRAY.md) · [Română](../ro/TRAY.md) · [日本語](../ja/TRAY.md) · [한국어](../ko/TRAY.md) · [中文](../zh/TRAY.md)
