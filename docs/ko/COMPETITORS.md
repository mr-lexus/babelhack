# Babel Hack이 원문과 번역을 함께 표시하는 이유

[← 문서](README.md)

2026년 10월 3일, 버전 0.2 설계를 위해 각 업체의 공식 문서를 검토했습니다. 가격을 비교하거나 정확도와 지연 시간을 독립적으로 측정하지는 않았습니다.

| 제품 | 문서에 나온 기능 | Babel Hack의 설계 결정 |
| --- | --- | --- |
| [Maestra](https://live.maestra.ai/transcribe/) | 실시간 자막, 번역, 용어집, 요약 | 한 화면에 두 언어를 표시하고 데모 제공 |
| [Wordly](https://www.wordly.ai/translation-software) | 자막, 오버레이, [용어집](https://help.wordly.ai/creating-glossaries), 녹취록 | 자막을 조절하고 결과를 저장하는 기능 제공 |
| [Notta](https://support.notta.ai/hc/en-us/articles/45649026891419-What-is-included-in-each-Notta-plan) | 이중 언어 전사, 검색, 메모, 내보내기 | 이전 대화 검색 및 TXT, Markdown, JSON 내보내기 지원 |

## 데스크톱 앱의 범위

사용자는 자신의 API 키를 사용합니다. 기록은 기기에 저장됩니다. 별도의 Babel Hack 계정은 필요 없습니다.

중간 인식 결과를 즉시 보여 주고 확정된 문장을 순서대로 번역해 깜빡임과 누락을 줄이고 비용을 관리했습니다. 이후 [임시 번역](LIVE_TRANSLATION.md)을 추가했습니다.

용어집은 OpenAI에 선호하는 번역을 알려 줍니다. Deepgram을 학습시키거나 특정 표현의 사용을 보장하지는 않습니다.

당시 버전은 클라우드 공유, 요약, 캘린더 봇, 더빙, 화자 식별, 마이크 입력, 오프라인 모델을 지원 범위에서 제외했습니다.

---

[Русский](../ru/COMPETITORS.md) · [English](../en/COMPETITORS.md) · [Українська](../uk/COMPETITORS.md) · [Deutsch](../de/COMPETITORS.md) · [Français](../fr/COMPETITORS.md) · [Español](../es/COMPETITORS.md) · [Português](../pt/COMPETITORS.md) · [Italiano](../it/COMPETITORS.md) · [Nederlands](../nl/COMPETITORS.md) · [Polski](../pl/COMPETITORS.md) · [Română](../ro/COMPETITORS.md) · [日本語](../ja/COMPETITORS.md) · **한국어** · [中文](../zh/COMPETITORS.md)
