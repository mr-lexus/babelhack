# Babel Hack · 동영상과 통화를 위한 번역 자막

[Русский](../ru/README.md) · [English](../en/README.md) · [Українська](../uk/README.md) · [Deutsch](../de/README.md) · [Français](../fr/README.md) · [Español](../es/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [Nederlands](../nl/README.md) · [Polski](../pl/README.md) · [Română](../ro/README.md) · [日本語](../ja/README.md) · **한국어** · [中文](../zh/README.md)

Babel Hack은 컴퓨터의 오디오 출력에서 음성을 인식하고 다른 앱 위에 별도 창으로 번역을 표시합니다.

**[다운로드](https://github.com/mr-lexus/babelhack/releases/latest)** · [오디오 데모](https://mr-lexus.github.io/babelhack/ko.html) · [설치 · Windows, macOS, Linux](PLATFORMS.md) · [보안](SECURITY.md)

음성 인식과 번역에 사용할 언어를 14개 언어 중에서 선택할 수 있습니다. 지원하는 언어 조합은 선택한 모델에 따라 다릅니다.

**설정 → 인터페이스 언어**에서 14개 언어 중 하나를 선택할 수 있습니다. 앱을 다시 시작해도 선택한 언어가 유지되며 음성 인식 및 번역 언어는 바뀌지 않습니다.

> 러시아어로 표시될 때 · **Настройки → Язык интерфейса → 한국어 → Сохранить настройки**

## 시작하기

1. 운영체제에 맞는 버전을 설치하세요. ‘데모’를 누르면 API 키 없이 예시를 볼 수 있습니다. 마지막 문장이 나온 뒤에도 **종료** 버튼을 눌러 데모를 종료하세요.
2. **설정**에서 언어와 출력 장치를 선택합니다. **음성 인식** 및 **텍스트 번역**에 각각 프로필을 지정합니다.
3. **설정 저장**을 누르세요. 음성 인식 및 번역 언어, 모델, 장치 및 기록 저장 설정은 다음 세션부터 적용됩니다.
4. **실시간 번역** 탭으로 돌아가 동영상을 재생하고 **번역 시작** 버튼을 누르세요.
5. **일시 정지**를 누르면 캡처가 일시 중지됩니다. 이미 받은 문장은 계속 표시될 수 있습니다. 세션을 끝내려면 **종료**를 누르세요.

![동영상과 통화를 위한 번역 자막](../images/babelhack-demo.png)

## 연결

**+ 추가**에서 템플릿을 선택합니다. 클라우드 서비스는 **매개변수**에서 전체 엔드포인트 URL과 모델 이름, 본인의 API 키(BYOK)를 입력합니다. 인증이 필요 없는 서버는 **키 없음**을 선택합니다. **연결 테스트**로 각 프로필을 확인합니다. 테스트 비용이 청구될 수 있습니다.

앱에서 로컬 모델을 실행하려면 [Babel Hack Engines](PLATFORMS.md#babel-hack-engines)를 설치하고 **이 컴퓨터의 Whisper** 및 **이 컴퓨터에서 번역**을 추가합니다. 모델을 다운로드하거나 **내 파일**로 음성 인식용 Whisper GGML과 번역용 GGUF를 선택합니다. CPU에서는 자막이 늦을 수 있습니다. GPU를 사용하려면 호환되는 빌드가 필요합니다.

인식 엔진이 오디오를 받습니다. 로컬 인식과 클라우드 번역을 함께 사용하면 클라우드 번역 서비스에 텍스트, 문맥, 용어집이 전송됩니다. 두 전송 대상을 확인하세요. 키는 프로필, 주소, 프로토콜, 인증 방식에 연결됩니다. 로컬 서버도 외부로 데이터를 전달할 수 있습니다.

## 자막 사용법

- **자막 창** 버튼으로 자막을 표시하거나 숨기세요. Windows와 X11에서는 Ctrl+Alt+T, macOS에서는 ⌘⌥T도 사용할 수 있습니다. Wayland에서는 버튼을 사용하세요.
- 상단 표시줄을 끌어 창을 이동하거나 오른쪽 아래 모서리를 끌어 크기를 조절하세요. 설정에서 **창을 가운데로 이동** 버튼을 누르면 창이 초기 크기로 돌아가고 중앙에 배치됩니다. Wayland에서는 컴포지터가 위치를 결정합니다.
- **설정**에서 자막 글꼴을 조정하고 용어집에 단어를 추가하거나 모델을 변경할 수 있습니다. 기본 모델은 Deepgram `nova-3`와 OpenAI `gpt-4.1-mini`입니다.
- 원문과 번역문 모두 검색할 수 있습니다. 세션을 TXT, Markdown 또는 JSON 형식으로 내보낼 수 있습니다.
- 텍스트가 보이지 않으면 오디오 표시기와 플레이어 음량을 확인하세요. 설정에서 음성 언어와 두 프로필을 확인하세요. **연결 진단**에서 지연 시간, 대기 중인 문장 수, 손실된 오디오 패킷 수를 볼 수 있습니다.

**어떤 소리를 인식하나요?** 알림을 포함해 선택한 출력 장치의 모든 소리를 가져옵니다. 앱 하나만 선택할 수 없습니다. 마이크는 사용하지 않습니다.

**왜 자막이 바뀌나요?** 말하는 동안 인식 결과가 수정됩니다. 지연 시간은 문장 길이와 네트워크에 따라 달라집니다. 번역 오류가 있을 수 있습니다.

**오프라인에서 쓸 수 있나요?** 두 모델과 엔진을 미리 설치하고 사용하는 서버가 클라우드 없이 동작하면 오프라인으로 쓸 수 있습니다. 데모와 저장된 기록도 사용할 수 있습니다.

**데이터는 어디에 저장되나요?** 앱은 오디오를 저장하지 않습니다. 대화 기록은 컴퓨터에 암호화되지 않은 상태로 저장되며 저장을 끌 수 있습니다. 키는 Credential Manager, Keychain 또는 Secret Service에 보관됩니다.

[시스템 트레이](TRAY.md) · [포럼 · Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [오류 신고](CONTRIBUTING.md)

## 개발

- [기여 방법](CONTRIBUTING.md) · [아키텍처](ARCHITECTURE.md) · [스트리밍 번역](LIVE_TRANSLATION.md)
- [프로젝트 웹사이트](WEBSITE.md) · [버전 배포](RELEASING.md) · [GitHub Actions](https://github.com/mr-lexus/babelhack/actions/workflows/desktop.yml)

## 프로젝트 이력

- [변경 기록](CHANGELOG.md) · [0.9.0](releases/0.9.0.md) · [0.8.0](releases/0.8.0.md) · [0.7.0](releases/0.7.0.md)
- [테스트 및 감사](AUDIT.md) · [제품 비교](COMPETITORS.md) · [동기화 관련 기록](legacy/README.md)

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE) · [Babel Hack](../../README.md)
