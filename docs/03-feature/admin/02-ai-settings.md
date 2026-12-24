---
sidebar_position: 2
description: "How to register an AI provider API key in VarSQL step by step, where to get a key for Claude, ChatGPT, Gemini and others, and how to choose models."
---

# AI settings

To use the [AI SQL assistant](/03-feature/user/11-ai-sql-assistant.md), an administrator registers the **API key** of an AI provider and chooses the models. It takes three steps: get a key, save it in **AI providers**, and check the model in **AI models**.

## 1. Get an API key

API keys are issued on each provider's own site. Sign in there, create a key and copy it. Most providers show a key only once, when it is created.

| Provider | Where to get a key |
| --- | --- |
| Anthropic Claude | [Claude Console](https://platform.claude.com/settings/keys) |
| OpenAI ChatGPT | [OpenAI Platform](https://platform.openai.com/api-keys) |
| Google Gemini | [Google AI Studio](https://aistudio.google.com/apikey) |
| Mistral AI | [Mistral Console](https://console.mistral.ai/api-keys) |
| DeepSeek | [DeepSeek Platform](https://platform.deepseek.com/api_keys) |
| xAI Grok | [xAI Console](https://console.x.ai) |
| NAVER HyperCLOVA X | [CLOVA Studio](https://clovastudio.ncloud.com) |
| Upstage Solar | [Upstage Console](https://console.upstage.ai/api-keys) |

Usage is billed by the provider, to the account that owns the key. Some providers require a payment method or credit before the key works.

## 2. Open AI providers

Log in with an administrator account, open the user menu at the top right and choose **Admin**. In the left menu, open **AI settings → AI providers**. The providers above are already registered, so you only add a key.

![AI provider list](/img/screens/ai/en/1-providers.png)

## 3. Enter the API key

1. Click the name of the provider in the list, for example **Anthropic Claude**. Its settings open on the right.
2. Check **Change API key**. The **New API key** field appears.
3. Paste the key you copied into **New API key**.
4. Press **Save**.

![Entering the API key](/img/screens/ai/en/3-key-input.png)

The key is stored encrypted and is never shown again, not even to administrators. You do not need to change **API Base URL** or **API version** unless you use a different endpoint.

## 4. Check that it is saved

After saving, the **API Key** column of the list shows **Saved**, and the line under the provider name reads `API Key : saved.`

![API key saved](/img/screens/ai/en/4-key-saved.png)

### Changing or removing a key

- **Change**: check **Change API key**, enter the new key and save.
- **Remove**: check **Change API key**, leave **New API key** empty and save. The saved key is deleted.
- **Stop using a provider**: set **Enabled** to `N`.

## 5. Check the models

Open **AI settings → AI models**. Models are registered for each provider, and each provider has one default model. Click a model name to see or change its settings.

![AI model management](/img/screens/ai/en/5-models.png)

| Item | Description |
| --- | --- |
| Model code / Name | The provider's model name used when calling the API, and the name shown in the interface |
| Enabled | Turn off models you do not use |
| Default model | One per provider. Setting a new default clears the previous one |
| Use for SQL generation | Only models with this turned on can be chosen in the AI SQL assistant |
| Max output tokens / Request timeout (ms) | Limits on response size and waiting time |
| Model options | Extra options passed to the model, as a JSON object. Example: `{"temperature": 0.2}` |

To add a model that is not in the list, press **New**, choose the provider and enter the model code exactly as the provider names it.

Users can use AI once a provider has an API key and at least one of its models is enabled for SQL generation.

## Provider settings

| Item | Description |
| --- | --- |
| Provider code / Name | The code that identifies the provider and the name shown in the interface |
| API Base URL / API version | The provider's API address. Change it to use a different endpoint |
| API Key | Stored encrypted and never shown again after saving |
| Sort order | Order in lists |
| Enabled | Turn off providers you do not use |

## If AI does not answer

- Check that the list shows **Saved** for the provider and that the provider and its model are **Enabled**.
- Check that the key is still valid on the provider's site and that the account has credit or a payment method.
- Check that the server can reach the provider's API address (firewall, proxy).
