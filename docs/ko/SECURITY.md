# 보안 · Babel Hack

[← 문서](README.md)

**[취약점 비공개 신고](https://github.com/mr-lexus/babelhack/security/advisories/new)**

버전, 재현 절차와 예상되는 영향을 적어 주세요. 양식이 열리지 않으면 세부 정보를 밝히지 말고 [Issues](https://github.com/mr-lexus/babelhack/issues/new/choose)에서 비공개 연락 수단을 요청하세요. 키, 프로필과 대화 내용은 공개하지 마세요. 수정 사항은 현재 0.x 계열의 새 버전에 반영됩니다.

## 어떤 소리를 인식하나요?

알림을 포함해 선택한 출력 장치의 모든 소리를 가져옵니다. 앱 하나만 선택할 수 없습니다. 마이크는 사용하지 않습니다.

인식 엔진이 오디오를 받습니다. 로컬 인식과 클라우드 번역을 함께 사용하면 클라우드 번역 서비스에 텍스트, 문맥, 용어집이 전송됩니다. 두 전송 대상을 확인하세요. 키는 프로필, 주소, 프로토콜, 인증 방식에 연결됩니다. 로컬 서버도 외부로 데이터를 전달할 수 있습니다.

## 데이터는 어디에 저장되나요?

앱은 오디오를 저장하지 않습니다. 대화 기록은 컴퓨터에 암호화되지 않은 상태로 저장되며 저장을 끌 수 있습니다. 키는 Credential Manager, Keychain 또는 Secret Service에 보관됩니다. 기본적으로 기록 저장이 켜져 있습니다.

EN → RU 데모는 API를 호출하거나 기록을 저장하지 않습니다. 실시간 번역 시 데이터 처리는 각 서비스의 계정 설정에 따라 달라집니다. 기록을 남기지 않으려면 시작하기 전에 **이 컴퓨터에 기록 저장** 항목을 해제하세요. **설정 저장**을 누르세요. 세션을 삭제해도 내보낸 파일은 남습니다.

## 프로필 및 업데이트

업데이트 전에 트레이에서 앱을 종료하세요. 같은 프로필로 두 버전을 동시에 실행하지 마세요. Interview Translator의 경로와 키 네임스페이스가 유지됩니다. 저장 위치를 바꾸려면 `BABELHACK_DATA_DIR` 또는 이전 변수 `INTERVIEW_TRANSLATOR_DATA_DIR` 에 절대 경로를 지정하세요. 운영체제의 키 저장소는 그대로 유지됩니다.

| 운영체제 | `config.json` · `sessions/` · `app.log` · `models/` |
| --- | --- |
| Windows | `%APPDATA%\interview-translator` |
| macOS | `~/Library/Application Support/interview-translator` |
| Linux | `$XDG_CONFIG_HOME/interview-translator` / `~/.config/interview-translator` |

[설치 · SHA256SUMS.txt](PLATFORMS.md) · [시스템 트레이](TRAY.md)

## 의존성 검사

`npm audit` · [audit-rust-dependencies.py](../../scripts/audit-rust-dependencies.py) · [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md) · [테스트 및 감사](AUDIT.md)

---

[Русский](../ru/SECURITY.md) · [English](../en/SECURITY.md) · [Українська](../uk/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [Français](../fr/SECURITY.md) · [Español](../es/SECURITY.md) · [Português](../pt/SECURITY.md) · [Italiano](../it/SECURITY.md) · [Nederlands](../nl/SECURITY.md) · [Polski](../pl/SECURITY.md) · [Română](../ro/SECURITY.md) · [日本語](../ja/SECURITY.md) · **한국어** · [中文](../zh/SECURITY.md)
