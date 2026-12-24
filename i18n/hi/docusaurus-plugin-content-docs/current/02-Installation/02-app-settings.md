---
sidebar_position: 3
description: "VarSQL सेटअप स्क्रीन चरण-दर-चरण: भाषा, एडमिन खाता, साइट सेटिंग, मेटा डेटाबेस और JDBC ड्राइवर अपलोड, सैंपल डेटाबेस, इंस्टॉल और रीस्टार्ट।"
---

# पहली बार का सेटअप

पहली बार `http://127.0.0.1:12345/varsql/` खोलने पर सेटअप स्क्रीन दिखाई देती है। इसमें चार चरण हैं और बहुत कम जानकारी भरनी होती है।

:::note
सेटअप स्क्रीन कोरियाई, अंग्रेज़ी, जापानी और चीनी में उपलब्ध है। नीचे के चित्र और बटनों के नाम अंग्रेज़ी स्क्रीन के हैं।
:::

## 1. शुरुआत

इंस्टॉल पथ जाँचें और स्क्रीन की भाषा (한국어, English, 日本語, 中文) चुनें, फिर **Start installation** दबाएँ। इंस्टॉल पथ `varsql-home` फ़ोल्डर है, या वह फ़ोल्डर जो आपने `VARSQL_HOME` में लिखा है।

![सेटअप की शुरुआत](/img/screens/setup/en/1-start.png)

## 2. एडमिन खाता (Admin account)

वह एडमिन खाता बनाएँ जिससे आप पहली बार लॉग इन करेंगे।

- **ID**, **Name**, **Email**
- **Password**: कम से कम 3 अक्षर, अक्षर और अंक दोनों, और ID से अलग

![एडमिन खाता](/img/screens/setup/en/2-account.png)

## 3. साइट सेटिंग (Site settings)

| आइटम | विवरण |
| --- | --- |
| Data path | अपलोड की गई फ़ाइलें कहाँ रखी जाती हैं। डिफ़ॉल्ट रूप से इंस्टॉल पथ |
| Charset | डिफ़ॉल्ट `UTF-8` |
| File retention (days) | एक्सपोर्ट / इम्पोर्ट की गई फ़ाइलें कितने दिन रखी जाती हैं |
| Meta DB type | VarSQL के अपने डेटा (उपयोगकर्ता, कनेक्शन आदि) का डेटाबेस। डिफ़ॉल्ट रूप से एम्बेडेड H2 |

![साइट सेटिंग](/img/screens/setup/en/3-site.png)

डिफ़ॉल्ट एम्बेडेड H2 (सूची में **H2 (내장)** लिखा होता है) के साथ और कुछ तैयार करने की ज़रूरत नहीं है। **Next** दबाएँ।

### H2 के अलावा कोई मेटा DB इस्तेमाल करना

VarSQL का अपना डेटा MySQL, MariaDB, Oracle, SQL Server, PostgreSQL, CUBRID या Tibero में रखा जा सकता है। पहले एक खाली डेटाबेस (स्कीमा) और ऐसा खाता तैयार करें जो टेबल और सीक्वेंस बना सके।

1. **Meta DB type** में डेटाबेस चुनें। जिस प्रकार के साथ **(no driver)** लिखा है, उसका JDBC ड्राइवर सर्वर पर अभी नहीं है।
2. ड्राइवर की jar फ़ाइल चुनें और **Upload driver** दबाएँ। सर्वर को रीस्टार्ट किए बिना आगे बढ़ सकते हैं। फ़ाइल `varsql-home/jdbcDriver/meta` में सेव होती है।
3. JDBC URL, DB user और password भरें।

![मेटा DB और JDBC ड्राइवर अपलोड](/img/screens/setup/en/3-metadb.png)

ड्राइवर खुद जोड़ने के लिए jar को पैकेज के `app` फ़ोल्डर में (`varsql.war` के बगल में) रखें और VarSQL रीस्टार्ट करें। अपने Tomcat पर इसे Tomcat के `lib` फ़ोल्डर में रखें।

| प्रकार | JDBC URL का उदाहरण |
| --- | --- |
| MySQL | `jdbc:mysql://localhost:3306/varsql` |
| MariaDB | `jdbc:mariadb://localhost:3306/varsql` |
| Oracle | `jdbc:oracle:thin:@localhost:1521/ORCLPDB1` |
| SQL Server | `jdbc:sqlserver://localhost:1433;databaseName=varsql;encrypt=false` |
| PostgreSQL | `jdbc:postgresql://localhost:5432/varsql` |
| CUBRID | `jdbc:cubrid:localhost:33000:varsql:::?charset=UTF-8` |
| Tibero | `jdbc:tibero:thin:@localhost:8629:tibero` |

:::caution
H2 के अलावा दूसरे मेटा डेटाबेस अभी असली सर्वरों पर पूरी तरह जाँचे नहीं गए हैं। प्रोडक्शन में इस्तेमाल करने से पहले टेस्ट इंस्टॉलेशन करके देखें।
:::

## 4. सैंपल डेटाबेस (Sample DB)

चुनें कि सैंपल डेटाबेस (`testdb`) बनाना है या नहीं, ताकि आप तुरंत SQL आज़मा सकें।

![सैंपल डेटाबेस](/img/screens/setup/en/4-example.png)

## 5. जाँचें और इंस्टॉल करें

जो भरा है उसे जाँचें और **Install** दबाएँ। किसी चरण पर वापस जाने के लिए **Edit** का उपयोग करें। इंस्टॉलेशन में एक-दो मिनट लगते हैं और उसकी प्रगति चरण-दर-चरण दिखाई जाती है।

![इंस्टॉलेशन की समीक्षा](/img/screens/setup/en/5-confirm.png)

## 6. सर्वर रीस्टार्ट करें

इंस्टॉलेशन पूरा होने पर VarSQL को रीस्टार्ट करें ताकि वह नई सेटिंग के साथ चले।

```bash
# Windows
bin\stop.bat
bin\start.bat

# Linux / macOS
bin/stop.sh
bin/start.sh
```

लगभग एक मिनट रुकें, फिर सेटअप स्क्रीन पर **Check restart** दबाएँ या `http://127.0.0.1:12345/varsql/` फिर से खोलें। लॉगिन पेज आने पर एडमिन खाते से लॉग इन करें।

## 7. लॉग इन करने के बाद

- **डेटाबेस खोलें**: लॉग इन के तुरंत बाद कोई डेटाबेस खुला नहीं होता। ऊपर **Select database** में `testdb` चुनें। वर्कस्पेस खुल जाता है और आप तुरंत SQL चला सकते हैं।
- **और डेटाबेस व उपयोगकर्ता**: एडमिन [डेटाबेस और मैनेजर](/docs/feature/admin/database-and-manager) में डेटाबेस रजिस्टर करता है, और मैनेजर [उपयोगकर्ता प्रबंधन](/docs/feature/manager/user-management) में उपयोगकर्ताओं को मंज़ूरी देता है।
- **AI सुविधाएँ**: [AI सेटिंग](/docs/feature/admin/ai-settings) में API key रजिस्टर करें।
