---
sidebar_position: 2
description: "VarSQL में AI प्रोवाइडर की API key चरण-दर-चरण रजिस्टर करना, Claude, ChatGPT, Gemini आदि की key कहाँ से मिलती है, और मॉडल कैसे चुनें।"
---

# AI सेटिंग

[AI SQL असिस्टेंट](/03-feature/user/11-ai-sql-assistant.md) इस्तेमाल करने के लिए एडमिन को AI प्रोवाइडर की **API key** रजिस्टर करनी होती है और मॉडल चुनने होते हैं। इसमें तीन चरण हैं: key लेना, उसे **AI providers** में सेव करना, और **AI models** में मॉडल जाँचना।

:::note
VarSQL की स्क्रीन कोरियाई, अंग्रेज़ी, जापानी और चीनी में उपलब्ध है। नीचे के चित्र और बटनों के नाम अंग्रेज़ी स्क्रीन के हैं।
:::

## 1. API key लें

API key हर प्रोवाइडर की अपनी साइट पर मिलती है। वहाँ साइन इन करें, key बनाएँ और कॉपी कर लें। ज़्यादातर प्रोवाइडर key केवल एक बार, बनाते समय दिखाते हैं।

| प्रोवाइडर | key कहाँ से लें |
| --- | --- |
| Anthropic Claude | [Claude Console](https://platform.claude.com/settings/keys) |
| OpenAI ChatGPT | [OpenAI Platform](https://platform.openai.com/api-keys) |
| Google Gemini | [Google AI Studio](https://aistudio.google.com/apikey) |
| Mistral AI | [Mistral Console](https://console.mistral.ai/api-keys) |
| DeepSeek | [DeepSeek Platform](https://platform.deepseek.com/api_keys) |
| xAI Grok | [xAI Console](https://console.x.ai) |
| NAVER HyperCLOVA X | [CLOVA Studio](https://clovastudio.ncloud.com) |
| Upstage Solar | [Upstage Console](https://console.upstage.ai/api-keys) |

उपयोग का बिल प्रोवाइडर उस खाते को भेजता है जिसकी key है। कुछ प्रोवाइडर में key चलने से पहले भुगतान का तरीका या क्रेडिट जोड़ना पड़ता है।

## 2. AI providers खोलें

एडमिन खाते से लॉग इन करें, ऊपर दाईं ओर के यूज़र मेनू में **Admin** चुनें। बाएँ मेनू में **AI settings → AI providers** खोलें। ऊपर के प्रोवाइडर पहले से रजिस्टर हैं, इसलिए केवल key जोड़नी है।

![AI प्रोवाइडर की सूची](/img/screens/ai/en/1-providers.png)

## 3. API key भरें

1. सूची में प्रोवाइडर के नाम पर क्लिक करें, जैसे **Anthropic Claude**। उसकी सेटिंग दाईं ओर खुलती है।
2. **Change API key** चेक करें। **New API key** फ़ील्ड दिखाई देता है।
3. कॉपी की हुई key को **New API key** में पेस्ट करें।
4. **Save** दबाएँ।

![API key भरना](/img/screens/ai/en/3-key-input.png)

key एन्क्रिप्ट करके सेव होती है और दोबारा कभी नहीं दिखाई जाती, एडमिन को भी नहीं। जब तक आप कोई दूसरा एंडपॉइंट इस्तेमाल न करें, **API Base URL** और **API version** बदलने की ज़रूरत नहीं है।

## 4. जाँचें कि key सेव हुई

सेव करने के बाद सूची के **API Key** कॉलम में **Saved** दिखता है, और प्रोवाइडर के नाम के नीचे `API Key : saved.` लिखा आता है।

![API key सेव हो गई](/img/screens/ai/en/4-key-saved.png)

### key बदलना या हटाना

- **बदलना**: **Change API key** चेक करें, नई key भरें और सेव करें।
- **हटाना**: **Change API key** चेक करें, **New API key** खाली छोड़ें और सेव करें। सेव की हुई key मिट जाती है।
- **प्रोवाइडर बंद करना**: **Enabled** को `N` करें।

## 5. मॉडल जाँचें

**AI settings → AI models** खोलें। मॉडल हर प्रोवाइडर के लिए रजिस्टर हैं और हर प्रोवाइडर का एक डिफ़ॉल्ट मॉडल होता है। मॉडल के नाम पर क्लिक करके उसकी सेटिंग देखें या बदलें।

![AI मॉडल प्रबंधन](/img/screens/ai/en/5-models.png)

| आइटम | विवरण |
| --- | --- |
| Model code / Name | API कॉल में इस्तेमाल होने वाला प्रोवाइडर का मॉडल नाम, और स्क्रीन पर दिखने वाला नाम |
| Enabled | जो मॉडल इस्तेमाल नहीं करते उन्हें बंद करें |
| Default model | हर प्रोवाइडर के लिए एक। नया डिफ़ॉल्ट चुनने पर पिछला हट जाता है |
| Use for SQL generation | केवल वही मॉडल AI SQL असिस्टेंट में चुने जा सकते हैं जिनमें यह चालू है |
| Max output tokens / Request timeout (ms) | जवाब के आकार और प्रतीक्षा समय की सीमा |
| Model options | मॉडल को भेजे जाने वाले अतिरिक्त विकल्प, JSON ऑब्जेक्ट के रूप में। उदाहरण: `{"temperature": 0.2}` |

जो मॉडल सूची में नहीं है उसे जोड़ने के लिए **New** दबाएँ, प्रोवाइडर चुनें और मॉडल कोड ठीक वैसा ही लिखें जैसा प्रोवाइडर लिखता है।

जब प्रोवाइडर की API key सेव हो और उसका कम से कम एक मॉडल SQL जनरेशन के लिए चालू हो, तब उपयोगकर्ता AI इस्तेमाल कर सकते हैं।

## प्रोवाइडर की सेटिंग

| आइटम | विवरण |
| --- | --- |
| Provider code / Name | प्रोवाइडर की पहचान का कोड और स्क्रीन पर दिखने वाला नाम |
| API Base URL / API version | प्रोवाइडर का API पता। दूसरा एंडपॉइंट इस्तेमाल करने के लिए बदलें |
| API Key | एन्क्रिप्ट करके सेव होती है और सेव के बाद दोबारा नहीं दिखती |
| Sort order | सूची में क्रम |
| Enabled | जो प्रोवाइडर इस्तेमाल नहीं करते उन्हें बंद करें |

## अगर AI जवाब न दे

- जाँचें कि सूची में प्रोवाइडर के लिए **Saved** दिख रहा है और प्रोवाइडर व उसका मॉडल **Enabled** हैं।
- प्रोवाइडर की साइट पर जाँचें कि key अभी मान्य है और खाते में क्रेडिट या भुगतान का तरीका है।
- जाँचें कि सर्वर प्रोवाइडर के API पते तक पहुँच सकता है (फ़ायरवॉल, प्रॉक्सी)।
