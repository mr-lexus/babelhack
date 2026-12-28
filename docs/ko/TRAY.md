# 시스템 트레이

[← 문서](README.md)

창을 숨겨도 세션과 자막은 계속 작동하며 저장하지 않은 설정도 유지됩니다. Windows에서는 아이콘을 왼쪽 클릭하면 창이 복원되고 오른쪽 클릭하면 메뉴가 열립니다. macOS와 Linux에서는 아이콘을 클릭하고 **Показать окно**(창 표시)를 선택하세요. 메뉴에서 번역, 자막, 설정을 제어할 수 있습니다. 캡처는 사용자가 요청할 때만 시작됩니다.

`close_to_tray`는 기본적으로 Windows와 macOS에서 켜져 있고 Linux에서는 꺼져 있습니다. Linux에서는 AppIndicator 확장이 필요할 수 있습니다. 별도 설정인 `minimize_to_tray`는 기본적으로 꺼져 있습니다. 트레이 생성에 실패하면 닫기와 최소화가 평소처럼 작동합니다. macOS에서는 Dock 아이콘도 숨겨집니다.

데모 후 **Завершить сессию**(세션 종료)를 선택하세요. **Выйти из приложения**(앱 종료)와 시스템 종료 명령은 캡처를 멈추고 대기 중인 작업이 끝나기를 기다린 다음 설정에 따라 기록을 저장합니다. 종료 요청이 반복되어도 종료 절차는 한 번만 실행됩니다.

## 검증

Windows에서는 별도의 데모 프로필로만 테스트하세요. `NATIVE_TEST_PROFILE=1`을 설정하고 `NATIVE_TEST_PID`에 테스트 프로세스 ID를 지정하세요. PowerShell 7(`NATIVE_PWSH`)과 포트 `9224`의 WebView2 CDP를 사용하세요. `node scripts/smoke-tray.mjs`로 숨기기, 복원, 일시 정지, 설정, 종료를 확인하세요. macOS와 Linux는 각 운영체제에서 확인하세요.

[smoke-tray.mjs](../../scripts/smoke-tray.mjs) · [native-tray-menu.ps1](../../scripts/native-tray-menu.ps1)

[tray.rs](../../src-tauri/src/tray.rs) · [lib.rs](../../src-tauri/src/lib.rs) · [Tauri](https://v2.tauri.app/learn/system-tray/)

---

[Русский](../ru/TRAY.md) · [English](../en/TRAY.md) · [Українська](../uk/TRAY.md) · [Deutsch](../de/TRAY.md) · [Français](../fr/TRAY.md) · [Español](../es/TRAY.md) · [Português](../pt/TRAY.md) · [Italiano](../it/TRAY.md) · [Nederlands](../nl/TRAY.md) · [Polski](../pl/TRAY.md) · [Română](../ro/TRAY.md) · [日本語](../ja/TRAY.md) · **한국어** · [中文](../zh/TRAY.md)
