---
sidebar_position: 6
description: "VarSQL अपग्रेड करना: पैकेज की फ़ाइलें बदलना, Docker, और 1.x से 2.0 में क्या बदला।"
---

# अपग्रेड करना

अपग्रेड करने से पहले हमेशा **इंस्टॉल पथ** (`varsql-home`) का **बैकअप** लें।

## तैयार पैकेज

1. `bin\stop.bat` (Linux: `bin/stop.sh`) से VarSQL बंद करें।
2. `varsql-home` फ़ोल्डर का बैकअप लें।
3. `app/varsql.war` और `bin` की `start` / `stop` स्क्रिप्ट को नए पैकेज की फ़ाइलों से बदलें। अगर आप `-jre` वाला पैकेज इस्तेमाल करते हैं, तो `jre` फ़ोल्डर भी बदलें।
4. `bin/env.bat`, `bin/env.sh`, `varsql-home` और `app` में रखी JDBC ड्राइवर की jar को जैसा है वैसा रहने दें।
5. `bin\start.bat` (Linux: `bin/start.sh`) से VarSQL शुरू करें।

## Docker

[Docker के साथ चलाना](/docs/Installation/docker#upgrading) के अनुसार नई इमेज पुल करें और उसी वॉल्यूम के साथ कंटेनर दोबारा बनाएँ।

## 1.x से 2.0 {#from-1x}

2.0 में रनटाइम बदल गया है।

| आइटम | 1.x | 2.0 |
| --- | --- | --- |
| Java | 17 | 21 या उससे नया |
| Tomcat | 9, अलग से इंस्टॉल | ज़रूरी नहीं (WAR खुद डिप्लॉय करने पर 10.1 या उससे नया) |
| पता | `/varsql` | `/varsql/` (स्क्रीन `/varsql/app/` के अंदर हैं) |

:::caution
एम्बेडेड मेटा डेटाबेस (H2) अपग्रेड हुआ है, इसलिए 1.x की बनाई `varsql.mv.db` फ़ाइल 2.0 में सीधे नहीं खुलती। पहले इंस्टॉल पथ का बैकअप लें और रिपॉज़िटरी के [`docs/08-BOOT3-MIGRATION-LOG.md`](https://github.com/varsqlinfo/varsql/blob/master/docs/08-BOOT3-MIGRATION-LOG.md) (कोरियाई) में दिए H2 माइग्रेशन के चरणों का पालन करें।
:::

कोड टेम्पलेट का सिंटैक्स भी बदल गया है। 1.x के Handlebars टेम्पलेट 2.0 में नहीं चलते: उन्हें [कोड टेम्पलेट](/docs/feature/user/table-template-create) के अनुसार दोबारा लिखें या डिफ़ॉल्ट पर रीसेट करें।
