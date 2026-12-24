---
sidebar_position: 2
description: "VarSQL AI SQL 도우미에 쓸 AI Provider 와 모델(Claude, ChatGPT, Gemini 등)을 설정하는 방법."
---

# AI 설정

[AI SQL 도우미](/03-feature/user/11-ai-sql-assistant.md)가 쓸 AI Provider 와 모델을 등록합니다. 관리자 화면의 **AI 설정** 에서 합니다.

![AI Provider 관리](/img/screens/ai-providers.png)

## AI Provider

다음 Provider 가 미리 등록되어 있습니다. 쓸 Provider 를 골라 **API Key** 를 넣으면 됩니다.

- Anthropic Claude
- OpenAI ChatGPT
- Google Gemini
- Mistral AI
- DeepSeek
- xAI Grok
- NAVER HyperCLOVA X
- Upstage Solar

| 항목 | 내용 |
| --- | --- |
| 코드 / 이름 | Provider 를 구분하는 코드와 화면에 보일 이름 |
| API Base URL / API 버전 | Provider 의 API 주소. 다른 주소를 쓸 때 바꿉니다 |
| API Key | 암호화해 저장하고, 저장한 뒤에는 다시 보여 주지 않습니다 |
| 사용 여부 | 사용하지 않는 Provider 는 끕니다 |

API Key 는 각 Provider 에서 발급받습니다. 사용 요금은 Provider 가 청구합니다.

## AI 모델

Provider 마다 쓸 모델을 등록합니다.

| 항목 | 내용 |
| --- | --- |
| 모델 코드 / 이름 | Provider 의 모델 이름과 화면에 보일 이름 |
| 기본 모델 | Provider 마다 하나 |
| SQL 생성에 사용 | 켠 모델만 AI SQL 도우미에서 고를 수 있습니다 |
| 최대 출력 토큰, 요청 제한 시간 | 응답 크기와 대기 시간 제한 |
| 모델 옵션 | 모델에 넘길 추가 옵션(JSON) |

Provider 의 API Key 와 SQL 생성에 쓸 모델이 모두 있어야 사용자 화면에서 AI 를 쓸 수 있습니다.
