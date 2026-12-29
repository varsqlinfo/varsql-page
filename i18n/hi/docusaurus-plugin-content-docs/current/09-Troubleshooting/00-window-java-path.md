---
sidebar_position: 1
description: "VarSQL शुरू होने की समस्याएँ ठीक करें: Java नहीं मिला, Java संस्करण, पोर्ट टकराव, लॉग और 1.x से अपग्रेड।"
---

# शुरू होने की समस्याएँ

## "Java was not found" या "Java 21 or later is required"

`bin\start.bat` (Linux: `bin/start.sh`) शुरू करने से पहले Java जाँचती है और समस्या होने पर इनमें से एक संदेश दिखाकर रुक जाती है।

```
[VarSQL] Java was not found (PATH: java).
[VarSQL] Java 21 or later is required, but this is Java 17.0.9 (PATH: java).
```

सबसे आसान तरीका Java वाला पैकेज है: Releases से अपने सिस्टम की `-jre` वाली फ़ाइल डाउनलोड करें। देखें [इंस्टॉल और शुरू करना](/02-Installation/01-app-installation.md)। अपना Java इस्तेमाल करने के लिए:

Java 21 या उससे नया इंस्टॉल करें और सेटिंग फ़ाइल में उसका फ़ोल्डर लिखें। उसका उपयोग केवल VarSQL करता है, इसलिए सिस्टम का Java जैसा है वैसा रहता है।

```bat
rem Windows: bin\env.bat
set "VARSQL_JAVA_HOME=C:\Java\jdk-21"
```

```bash
# Linux / macOS: bin/env.sh
VARSQL_JAVA_HOME="/usr/lib/jvm/java-21-openjdk"
```

- JDK का फ़ोल्डर ही लिखें, उसका `bin` फ़ोल्डर नहीं।
- संदेश में कोष्ठक के अंदर का पाठ बताता है कि Java कहाँ से लिया गया: `VARSQL_JAVA_HOME in bin\env.bat`, `JAVA_HOME` या `PATH`। अगर `VARSQL_JAVA_HOME` लिखा है, तो आपका लिखा फ़ोल्डर गलत है।
- `bundled jre` का मतलब पैकेज के `jre` फ़ोल्डर का Java है।

### इसके बजाय JAVA_HOME एनवायरनमेंट वेरिएबल का उपयोग

जब `VARSQL_JAVA_HOME` खाली होता है, तो `JAVA_HOME` एनवायरनमेंट वेरिएबल का उपयोग होता है। Windows पर: This PC पर राइट-क्लिक → Properties → Advanced system settings → Environment Variables → New।

- Variable name: `JAVA_HOME`
- Variable value: Java 21 का इंस्टॉल पथ, उदाहरण के लिए `C:\Java\jdk-21`

सेट करने के बाद नया कमांड प्रॉम्प्ट खोलें और फिर से शुरू करें।

## शुरू हो जाता है पर पेज नहीं खुलता

- **एक मिनट रुकें**: शुरू होने में लगभग एक मिनट लगता है। पता स्क्रिप्ट शुरू होते ही दिख जाता है, पर पेज तभी खुलता है जब सर्वर तैयार हो जाए।
- **पता**: `http://127.0.0.1:12345/varsql/`। पोर्ट `bin/env.bat` (`bin/env.sh`) का `VARSQL_PORT` है।
- **पोर्ट टकराव**: अगर कोई दूसरा प्रोग्राम वह पोर्ट इस्तेमाल करता है, तो `VARSQL_PORT` बदलें और फिर से शुरू करें।
- **लॉग**: `varsql-home/logs` में त्रुटियाँ देखें। Linux पर बैकग्राउंड में शुरू करने पर कंसोल आउटपुट `varsql-home/logs/console.log` में होता है।

## Linux पर "Permission denied"

एक बार स्क्रिप्ट को चलाने की अनुमति दें।

```bash
chmod +x bin/*.sh
```

## ज़बरदस्ती बंद करने के बाद शुरू नहीं होता

VarSQL को Task Manager, `taskkill /F` या `kill -9` से बंद करने पर आंतरिक डेटाबेस फ़ाइल खराब हो सकती है। इसे हमेशा `bin\stop.bat` (Linux: `bin/stop.sh`) से बंद करें, और फ़ाइल खराब हो जाए तो `varsql-home` को बैकअप से वापस लाएँ।

## 1.x से अपग्रेड के बाद शुरू नहीं होता

1.x की एम्बेडेड डेटाबेस फ़ाइल 2.0 में सीधे नहीं खुलती। देखें [अपग्रेड करना](/02-Installation/05-upgrade.md#from-1x)।
