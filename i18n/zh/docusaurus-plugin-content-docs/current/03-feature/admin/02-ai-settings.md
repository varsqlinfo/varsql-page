---
sidebar_position: 2
description: "在 VarSQL 中注册 AI 提供方 API 密钥的步骤，Claude、ChatGPT、Gemini 等的密钥获取地址，以及模型设置方法。"
---

# AI 设置

要使用 [AI SQL 助手](/03-feature/user/11-ai-sql-assistant.md)，需要由管理员注册 AI 提供方的 **API 密钥**并选定模型。共三步：获取密钥、保存到 **AI 提供方**、在 **AI 模型**中确认模型。

## 1. 获取 API 密钥

API 密钥在各提供方的网站上申请。登录后创建密钥并复制保存。大多数提供方只在创建时显示一次密钥。

| 提供方 | 密钥获取地址 |
| --- | --- |
| Anthropic Claude | [Claude Console](https://platform.claude.com/settings/keys) |
| OpenAI ChatGPT | [OpenAI Platform](https://platform.openai.com/api-keys) |
| Google Gemini | [Google AI Studio](https://aistudio.google.com/apikey) |
| Mistral AI | [Mistral Console](https://console.mistral.ai/api-keys) |
| DeepSeek | [DeepSeek Platform](https://platform.deepseek.com/api_keys) |
| xAI Grok | [xAI Console](https://console.x.ai) |
| NAVER HyperCLOVA X | [CLOVA Studio](https://clovastudio.ncloud.com) |
| Upstage Solar | [Upstage Console](https://console.upstage.ai/api-keys) |

使用费用由提供方向密钥所属账号收取。部分提供方需要先绑定付款方式或充值，密钥才能使用。

## 2. 打开 AI 提供方页面

用管理员账号登录，在右上角的用户菜单中选择**管理员**。在左侧菜单中打开 **AI 设置 → AI 提供方**。上面的提供方已预先注册，只需填入密钥。

![AI 提供方列表](/img/screens/ai/zh/1-providers.png)

## 3. 输入 API 密钥

1. 在列表中点击提供方名称，例如 **Anthropic Claude**。右侧会打开它的设置。
2. 勾选**更改 API 密钥**，会出现**新 API 密钥**输入框。
3. 把复制的密钥粘贴到**新 API 密钥**中。
4. 点击**保存**。

![输入 API 密钥](/img/screens/ai/zh/3-key-input.png)

密钥加密保存，保存后不再显示，管理员也看不到。除非使用其他端点，否则无需修改 **API Base URL** 和 **API 版本**。

## 4. 确认已保存

保存后，列表的 **API Key** 列显示**已保存**，提供方名称下方显示 `API Key : 已保存。`

![API 密钥已保存](/img/screens/ai/zh/4-key-saved.png)

### 更改或删除密钥

- **更改**：勾选**更改 API 密钥**，输入新密钥并保存。
- **删除**：勾选**更改 API 密钥**，将**新 API 密钥**留空并保存，已保存的密钥会被删除。
- **停用提供方**：将**是否启用**设为 `N`。

## 5. 确认模型

打开 **AI 设置 → AI 模型**。模型按提供方注册，每个提供方有一个默认模型。点击模型名称可以查看或修改设置。

![AI 模型管理](/img/screens/ai/zh/5-models.png)

| 项目 | 说明 |
| --- | --- |
| 模型代码 / 名称 | 调用 API 时使用的提供方模型名，以及界面上显示的名称 |
| 是否启用 | 关闭不使用的模型 |
| 默认模型 | 每个提供方一个。指定新的默认模型后，原来的会被取消 |
| 用于生成 SQL | 只有开启此项的模型才能在 AI SQL 助手中选择 |
| 最大输出令牌数 / 请求超时(ms) | 响应长度和等待时间的限制 |
| 模型选项 | 传给模型的附加选项（JSON 对象）。例：`{"temperature": 0.2}` |

列表中没有的模型，可点击**新建**，选择提供方，并按提供方使用的名称原样输入模型代码来添加。

只要提供方已保存 API 密钥，并且它至少有一个模型开启了用于生成 SQL，用户就可以使用 AI。

## 提供方设置项

| 项目 | 说明 |
| --- | --- |
| 提供方代码 / 名称 | 标识提供方的代码和界面上显示的名称 |
| API Base URL / API 版本 | 提供方的 API 地址。使用其他端点时修改 |
| API Key | 加密保存，保存后不再显示 |
| 排序 | 在列表中的顺序 |
| 是否启用 | 关闭不使用的提供方 |

## AI 没有响应时

- 确认列表中显示**已保存**，并且提供方和模型的**是否启用**都已开启。
- 在提供方网站上确认密钥仍然有效，账号有余额或已绑定付款方式。
- 确认服务器可以访问提供方的 API 地址（防火墙、代理）。
