---
sidebar_position: 2
description: "VarSQL 에 AI Provider 의 API Key 를 등록하는 방법을 순서대로, Claude · ChatGPT · Gemini 등의 키 발급 주소와 모델 설정까지."
---

# AI 설정

[AI SQL 도우미](/03-feature/user/11-ai-sql-assistant.md)를 쓰려면 관리자가 AI Provider 의 **API Key** 를 등록하고 모델을 정해야 합니다. 키를 발급받고, **AI Provider** 에 저장하고, **AI 모델** 을 확인하는 세 단계입니다.

## 1. API Key 발급받기

API Key 는 각 Provider 의 사이트에서 발급합니다. 로그인해서 키를 만들고 복사해 둡니다. 대부분 키는 만들 때 한 번만 보여 줍니다.

| Provider | 키 발급 주소 |
| --- | --- |
| Anthropic Claude | [Claude Console](https://platform.claude.com/settings/keys) |
| OpenAI ChatGPT | [OpenAI Platform](https://platform.openai.com/api-keys) |
| Google Gemini | [Google AI Studio](https://aistudio.google.com/apikey) |
| Mistral AI | [Mistral Console](https://console.mistral.ai/api-keys) |
| DeepSeek | [DeepSeek Platform](https://platform.deepseek.com/api_keys) |
| xAI Grok | [xAI Console](https://console.x.ai) |
| NAVER HyperCLOVA X | [CLOVA Studio](https://clovastudio.ncloud.com) |
| Upstage Solar | [Upstage Console](https://console.upstage.ai/api-keys) |

사용 요금은 Provider 가 키를 가진 계정에 청구합니다. Provider 에 따라 결제 수단이나 크레딧을 등록해야 키가 동작합니다.

## 2. AI Provider 화면 열기

관리자 계정으로 로그인해 오른쪽 위 사용자 메뉴에서 **관리자** 를 고릅니다. 왼쪽 메뉴에서 **AI 설정 → AI Provider** 를 엽니다. 위의 Provider 는 미리 등록되어 있으므로 키만 넣으면 됩니다.

![AI Provider 목록](/img/screens/ai/ko/1-providers.png)

## 3. API Key 입력

1. 목록에서 Provider 이름을 누릅니다. 예: **Anthropic Claude**. 오른쪽에 설정이 열립니다.
2. **API Key 변경** 을 체크합니다. **새 API Key** 입력 칸이 나타납니다.
3. 복사해 둔 키를 **새 API Key** 에 붙여 넣습니다.
4. **저장** 을 누릅니다.

![API Key 입력](/img/screens/ai/ko/3-key-input.png)

키는 암호화해서 저장하며, 저장한 뒤에는 관리자에게도 다시 보여 주지 않습니다. 다른 엔드포인트를 쓰는 경우가 아니면 **API Base URL** 과 **API 버전** 은 바꾸지 않아도 됩니다.

## 4. 저장됐는지 확인

저장하면 목록의 **API Key** 칸에 **저장됨** 이 표시되고, Provider 이름 아래에 `API Key : 저장되어 있습니다.` 가 나옵니다.

![API Key 저장됨](/img/screens/ai/ko/4-key-saved.png)

### 키 바꾸기와 지우기

- **바꾸기**: **API Key 변경** 을 체크하고 새 키를 넣어 저장합니다.
- **지우기**: **API Key 변경** 을 체크하고 **새 API Key** 를 비운 채 저장합니다. 저장된 키가 지워집니다.
- **Provider 를 쓰지 않기**: **사용 여부** 를 `N` 으로 바꿉니다.

## 5. 모델 확인

**AI 설정 → AI 모델** 을 엽니다. 모델은 Provider 별로 등록되어 있고 Provider 마다 기본 모델이 하나 있습니다. 모델 이름을 누르면 설정을 보거나 바꿀 수 있습니다.

![AI 모델 관리](/img/screens/ai/ko/5-models.png)

| 항목 | 설명 |
| --- | --- |
| 모델 코드 / 이름 | API 를 부를 때 쓰는 Provider 의 모델명과 화면에 보이는 이름 |
| 사용 여부 | 쓰지 않는 모델은 끕니다 |
| 기본 모델 | Provider 마다 하나. 새로 지정하면 이전 기본 모델은 풀립니다 |
| SQL 생성에 사용 | 켠 모델만 AI SQL 도우미에서 고를 수 있습니다 |
| 최대 출력 토큰 / 요청 제한 시간(ms) | 응답 길이와 대기 시간 제한 |
| 모델 옵션 | 모델에 넘길 추가 옵션(JSON 객체). 예: `{"temperature": 0.2}` |

목록에 없는 모델은 **새로 만들기** 를 눌러 Provider 를 고르고, 모델 코드를 Provider 가 쓰는 이름 그대로 입력해 추가합니다.

Provider 에 API Key 가 저장되어 있고 그 Provider 의 모델 중 하나 이상이 SQL 생성에 사용으로 켜져 있으면 사용자가 AI 를 쓸 수 있습니다.

## Provider 설정 항목

| 항목 | 설명 |
| --- | --- |
| Provider 코드 / 이름 | Provider 를 구분하는 코드와 화면에 보이는 이름 |
| API Base URL / API 버전 | Provider 의 API 주소. 다른 엔드포인트를 쓸 때 바꿉니다 |
| API Key | 암호화해서 저장하며, 저장한 뒤에는 다시 보여 주지 않습니다 |
| 정렬순서 | 목록에 나오는 순서 |
| 사용 여부 | 쓰지 않는 Provider 는 끕니다 |

## AI 가 응답하지 않을 때

- 목록에 **저장됨** 이 표시되는지, Provider 와 모델의 **사용 여부** 가 켜져 있는지 확인합니다.
- Provider 사이트에서 키가 유효한지, 계정에 크레딧이나 결제 수단이 있는지 확인합니다.
- 서버에서 Provider 의 API 주소로 나갈 수 있는지(방화벽, 프록시) 확인합니다.
