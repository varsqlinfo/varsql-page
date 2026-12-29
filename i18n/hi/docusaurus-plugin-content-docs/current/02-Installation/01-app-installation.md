---
sidebar_position: 2
description: "VarSQL को चरण-दर-चरण इंस्टॉल करें: पैकेज अनज़िप करें, env.bat / env.sh में Java का पथ सेट करें, start.bat / start.sh चलाएँ और सेटअप स्क्रीन खोलें।"
---

# इंस्टॉल और शुरू करना

VarSQL एक तैयार पैकेज के रूप में आता है जिसे अनज़िप करके सीधे चलाया जा सकता है। Tomcat इंस्टॉल करने की ज़रूरत नहीं है: वेब सर्वर `varsql.war` के अंदर है।

[Releases](https://github.com/varsqlinfo/varsql/releases/latest) पर हर रिलीज़ में ये फ़ाइलें होती हैं।

| फ़ाइल | सामग्री |
| --- | --- |
| `varsql-<version>-<platform>-jre.zip` / `.tar.gz` | VarSQL, उसकी स्टार्ट स्क्रिप्ट और `jre` फ़ोल्डर में Java रनटाइम (Eclipse Temurin 21 JRE)। **Java इंस्टॉल करने की ज़रूरत नहीं है।** हर सिस्टम के लिए एक फ़ाइल |
| `varsql-<version>.zip` | VarSQL और उसकी स्टार्ट स्क्रिप्ट, Java के बिना। उन सिस्टम के लिए जिनमें Java 21 या उससे नया पहले से इंस्टॉल है |
| `varsql-<version>.war` | केवल WAR, `java -jar` के लिए या मौजूदा Tomcat 10.1 या उससे नए के लिए। Java 21 या उससे नया चाहिए |
| `varsql-<version>.sha256` | ऊपर की सभी फ़ाइलों के SHA-256 चेकसम |

## 1. डाउनलोड करें और अनज़िप करें

अगर सिस्टम में Java नहीं है या पुराना है, तो अपने सिस्टम की `-jre` वाली फ़ाइल लें। अगर Java 21 या उससे नया पहले से इंस्टॉल है, तो छोटी फ़ाइल `varsql-<version>.zip` हर सिस्टम पर चलती है।

| सिस्टम | फ़ाइल |
| --- | --- |
| Windows (x64) | `varsql-<version>-windows-x64-jre.zip` |
| Linux (x64) | `varsql-<version>-linux-x64-jre.tar.gz` |
| Linux (ARM64) | `varsql-<version>-linux-aarch64-jre.tar.gz` |
| macOS (Apple silicon) | `varsql-<version>-macos-aarch64-jre.tar.gz` |
| macOS (Intel) | `varsql-<version>-macos-x64-jre.tar.gz` |
| कोई भी सिस्टम जिसमें Java 21 या उससे नया इंस्टॉल है | `varsql-<version>.zip` |

इसे जहाँ चाहें वहाँ खोलें। बिना स्पेस वाला पथ बेहतर है। हर फ़ाइल `varsql-<version>` फ़ोल्डर में खुलती है। नीचे के कमांड में `<version>` की जगह रिलीज़ नंबर लिखें, जैसे `2.8.0`।

**Windows**

Releases से फ़ाइल डाउनलोड करके अनज़िप करें (राइट-क्लिक → Extract All), या कमांड प्रॉम्प्ट में:

```bat
curl.exe -LO https://github.com/varsqlinfo/varsql/releases/download/v<version>/varsql-<version>-windows-x64-jre.zip
tar -xf varsql-<version>-windows-x64-jre.zip
```

**Linux**

ARM64 पर `linux-x64` की जगह `linux-aarch64` लिखें। `uname -m` से पता चलता है कि आपका सिस्टम कौन-सा है (`x86_64` या `aarch64`)।

```bash
curl -LO https://github.com/varsqlinfo/varsql/releases/download/v<version>/varsql-<version>-linux-x64-jre.tar.gz
tar xzf varsql-<version>-linux-x64-jre.tar.gz
```

**macOS**

Intel Mac पर `macos-aarch64` की जगह `macos-x64` लिखें। `uname -m` से पता चलता है कि आपका सिस्टम कौन-सा है (`arm64` या `x86_64`)।

```bash
curl -LO https://github.com/varsqlinfo/varsql/releases/download/v<version>/varsql-<version>-macos-aarch64-jre.tar.gz
tar xzf varsql-<version>-macos-aarch64-jre.tar.gz
```

अगर फ़ाइल ब्राउज़र से डाउनलोड की है और macOS उसके अंदर का Java चलाने से मना करे, तो डाउनलोड का निशान एक बार हटा दें: `xattr -dr com.apple.quarantine varsql-<version>`

**Java के बिना (`varsql-<version>.zip`)**: हर सिस्टम पर एक जैसा। अनज़िप करें और देख लें कि Java 21 या उससे नया इंस्टॉल है ([चरण 3](#java-path) देखें)।

डाउनलोड की जाँच के लिए उसके SHA-256 की तुलना `varsql-<version>.sha256` में उस फ़ाइल की पंक्ति से करें।

```bash
# Windows
certutil -hashfile varsql-<version>-windows-x64-jre.zip SHA256

# Linux
sha256sum varsql-<version>-linux-x64-jre.tar.gz

# macOS
shasum -a 256 varsql-<version>-macos-aarch64-jre.tar.gz
```

```
varsql-<version>/
├─ app/
│  └─ varsql.war            VarSQL। JDBC ड्राइवर की jar भी इसी फ़ोल्डर में रखी जाती हैं
├─ bin/
│  ├─ env.bat, env.sh       सेटिंग: Java पथ, इंस्टॉल पथ, पोर्ट, JVM विकल्प
│  ├─ start.bat, start.sh   शुरू करना
│  └─ stop.bat, stop.sh     बंद करना
├─ jre/                     Java रनटाइम (केवल -jre वाली फ़ाइलों में)
├─ licenses/                शामिल ओपन सोर्स सॉफ़्टवेयर के लाइसेंस
├─ README.txt
├─ LICENSE.txt              Apache License 2.0
└─ THIRD-PARTY-LICENSES.txt
```

`varsql-home` फ़ोल्डर (इंस्टॉल पथ) पहली बार VarSQL शुरू करने पर `bin` के बगल में बनता है।

## 2. शुरू करें

`bin` फ़ोल्डर की स्टार्ट स्क्रिप्ट चलाएँ।

```bash
# Windows
bin\start.bat

# Linux / macOS
bin/start.sh
```

Java मिल जाने पर स्क्रिप्ट उपयोग किया जा रहा Java, इंस्टॉल पथ और पता दिखाती है। सर्वर लगभग एक मिनट में तैयार हो जाता है।

```
[VarSQL] java    : C:\Java\jdk-21\bin\java.exe (21.0.2)
[VarSQL] home    : C:\varsql\varsql-<version>\varsql-home
[VarSQL] address : http://127.0.0.1:12345/varsql/
```

- **Windows**: VarSQL उसी विंडो में चलता है। उसे खुला रखें। `Ctrl+C` से बंद करने पर VarSQL रुक जाता है।
- **Linux / macOS**: `bin/start.sh` VarSQL को बैकग्राउंड में शुरू करके लौट आती है। टर्मिनल में ही चलाने के लिए `bin/start.sh run` का उपयोग करें (`Ctrl+C` से बंद करें)।
- अगर Linux `Permission denied` दिखाए, तो एक बार स्क्रिप्ट को चलाने की अनुमति दें: `chmod +x bin/*.sh`

## 3. अगर Java न मिले: Java का पथ सेट करें {#java-path}

स्टार्ट स्क्रिप्ट शुरू करने से पहले Java का संस्करण जाँचती है। अगर Java नहीं है या 21 से पुराना है, तो वह इनमें से एक संदेश दिखाकर रुक जाती है।

```
[VarSQL] Java was not found (PATH: java).
[VarSQL] Install Java 21 or later (or use the VarSQL package that includes a JRE), then open bin\env.bat and set its folder:
[VarSQL]     set "VARSQL_JAVA_HOME=C:\path\to\jdk-21"
```

```
[VarSQL] Java 21 or later is required, but this is Java 17.0.9 (PATH: java).
```

इसे ठीक करने के दो तरीके हैं।

- **Java वाला पैकेज इस्तेमाल करें**: अपने सिस्टम की `-jre` वाली फ़ाइल डाउनलोड करें (चरण 1)। कुछ भी इंस्टॉल नहीं करना पड़ता।
- **Java 21 या उससे नया इंस्टॉल करें**:

```bash
# Windows
winget install EclipseAdoptium.Temurin.21.JRE

# Ubuntu / Debian
sudo apt install openjdk-21-jre-headless

# RHEL / Rocky Linux / Fedora
sudo dnf install java-21-openjdk-headless

# macOS (Homebrew)
brew install --cask temurin@21
```

आप [Adoptium](https://adoptium.net/temurin/releases/?version=21) से इंस्टॉलर भी डाउनलोड कर सकते हैं।

अगर इंस्टॉल किया गया Java `PATH` का `java` नहीं है, तो सेटिंग फ़ाइल को टेक्स्ट एडिटर में खोलें और वह फ़ोल्डर लिखें जहाँ Java इंस्टॉल है। JDK का फ़ोल्डर ही लिखें, उसका `bin` फ़ोल्डर नहीं।

**Windows — `bin\env.bat`**

```bat
rem Java 21 or later is required.
rem If the "java" on PATH is older (or missing), set the JDK/JRE folder here.
set "VARSQL_JAVA_HOME=C:\Java\jdk-21"
```

**Linux / macOS — `bin/env.sh`**

```bash
# Java 21 or later is required.
# If the "java" on PATH is older (or missing), set the JDK/JRE folder here.
VARSQL_JAVA_HOME="/usr/lib/jvm/java-21-openjdk"
```

फ़ाइल सेव करें और स्टार्ट स्क्रिप्ट फिर से चलाएँ। Java इस क्रम में खोजा जाता है: `VARSQL_JAVA_HOME`, फिर पैकेज का `jre` फ़ोल्डर (`-jre` वाली फ़ाइलें), फिर `JAVA_HOME` एनवायरनमेंट वेरिएबल, फिर `PATH` का `java`। अगर `VARSQL_JAVA_HOME` खाली है और बाकी में से कोई एक Java 21 या उससे नया है, तो कुछ सेट करने की ज़रूरत नहीं है।

## 4. अन्य सेटिंग

बाकी सेटिंग भी उसी फ़ाइल में हैं। इन्हें शुरू करने से पहले बदलें।

| नाम | डिफ़ॉल्ट | विवरण |
| --- | --- | --- |
| `VARSQL_JAVA_HOME` | खाली | Java 21 या उससे नए का फ़ोल्डर। खाली होने पर पैकेज का `jre` फ़ोल्डर, फिर `JAVA_HOME`, फिर `PATH` का `java` |
| `VARSQL_HOME` | खाली | इंस्टॉल पथ (सेटिंग, आंतरिक DB, अपलोड की गई फ़ाइलें, लॉग)। खाली होने पर पैकेज का `varsql-home` फ़ोल्डर |
| `VARSQL_PORT` | `12345` | HTTP पोर्ट। अगर कोई दूसरा प्रोग्राम इस पोर्ट का उपयोग करता है तो इसे बदलें |
| `VARSQL_JAVA_OPTS` | `-Xms512m -Xmx2g` | मेमोरी जैसे JVM विकल्प |

```bat
rem bin\env.bat
set "VARSQL_HOME=D:\varsql-data"
set "VARSQL_PORT=18080"
```

कॉन्टेक्स्ट पथ (`/varsql`) बदला नहीं जा सकता।

## 5. ब्राउज़र में खोलें

```
http://127.0.0.1:12345/varsql/
```

अगर आपने `VARSQL_PORT` बदला है, तो वही पोर्ट इस्तेमाल करें। पहली बार [सेटअप स्क्रीन](/02-Installation/02-app-settings.md) दिखाई देती है।

## 6. बंद करें

```bash
# Windows
bin\stop.bat

# Linux / macOS
bin/stop.sh
```

स्टॉप स्क्रिप्ट VarSQL को अपना आंतरिक डेटाबेस डिस्क पर लिखने देती है और फिर उसे बंद करती है।

```
[VarSQL] stopped.
```

:::caution
VarSQL को Task Manager, `taskkill /F` या `kill -9` से बंद न करें। ज़बरदस्ती बंद करने से आंतरिक डेटाबेस फ़ाइल खराब हो सकती है।
:::

## साथ में आने वाला Java रनटाइम {#bundled-jre}

`-jre` वाली फ़ाइलों के `jre` फ़ोल्डर में बिना बदलाव वाला Eclipse Temurin 21 JRE होता है। इसका उपयोग केवल VarSQL करता है: सिस्टम में कुछ इंस्टॉल नहीं होता और `PATH` नहीं बदलता।

- **दूसरा Java**: उसका फ़ोल्डर `VARSQL_JAVA_HOME` में लिखें, या `jre` फ़ोल्डर हटा दें।
- **Java के सुरक्षा अपडेट**: `jre` फ़ोल्डर को नए VarSQL पैकेज के फ़ोल्डर से बदलें, या `VARSQL_JAVA_HOME` में वह Java लिखें जिसे आप खुद अपडेट रखते हैं।
- **लाइसेंस**: रनटाइम VarSQL से अलग प्रोग्राम है और GNU GPL v2 + Classpath Exception के अंतर्गत है। `licenses/JRE-NOTICE.txt` और रनटाइम का `legal` फ़ोल्डर देखें।

## केवल WAR {#war-only}

### java -jar से चलाएँ

WAR फ़ाइल को सीधे चलाया जा सकता है।

```bash
java -Dfile.encoding=UTF-8 -jar varsql-<version>.war --server.port=12345 --server.servlet.context-path=/varsql
```

WAR फ़ाइल में Java नहीं होता, इसलिए Java 21 या उससे नया इंस्टॉल होना चाहिए ([हर सिस्टम के कमांड](#java-path))। Java इंस्टॉल किए बिना चलाने के लिए `java` की जगह `-jre` पैकेज का Java इस्तेमाल करें: `varsql-<version>/jre/bin/java` (Windows: `jre\bin\java.exe`, macOS: `jre/Contents/Home/bin/java`)।

- `http://localhost:12345/varsql/` खोलें
- डिफ़ॉल्ट इंस्टॉल पथ आपके होम फ़ोल्डर में `.varsql` है। इसे `-Dcom.varsql.resource.root=path` से बदलें।

### अपने Tomcat पर डिप्लॉय करें

फ़ाइल को Tomcat 10.1 या उससे नए के `webapps` फ़ोल्डर में `varsql.war` नाम से कॉपी करें और Tomcat शुरू करें। यह Tomcat 9 या उससे पुराने पर नहीं चलता।

## आगे

[पहली बार का सेटअप](/02-Installation/02-app-settings.md) पर जाएँ।
