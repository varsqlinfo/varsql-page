---
sidebar_position: 2
description: "Set up AI providers and models (Claude, ChatGPT, Gemini and more) for the VarSQL AI SQL assistant."
---

# AI settings

Register the AI providers and models used by the [AI SQL assistant](/03-feature/user/11-ai-sql-assistant.md), under **AI settings** in the Admin screen.

![AI provider management](/img/screens/ai-providers.png)

## AI providers

The following providers are registered out of the box. Pick the one you use and enter its **API Key**.

- Anthropic Claude
- OpenAI ChatGPT
- Google Gemini
- Mistral AI
- DeepSeek
- xAI Grok
- NAVER HyperCLOVA X
- Upstage Solar

| Item | Description |
| --- | --- |
| Code / Name | The code that identifies the provider and the name shown in the interface |
| API Base URL / API version | The provider's API address. Change it to use a different endpoint |
| API Key | Stored encrypted and never shown again after saving |
| Enabled | Turn off providers you do not use |

API keys are issued by each provider, and usage is billed by the provider.

## AI models

Register the models to use for each provider.

| Item | Description |
| --- | --- |
| Model code / Name | The provider's model name and the name shown in the interface |
| Default model | One per provider |
| Use for SQL generation | Only models with this turned on can be chosen in the AI SQL assistant |
| Max output tokens, request timeout | Limits on response size and waiting time |
| Model options | Extra options passed to the model (JSON) |

Users can use AI once a provider has an API key and at least one model is enabled for SQL generation.
