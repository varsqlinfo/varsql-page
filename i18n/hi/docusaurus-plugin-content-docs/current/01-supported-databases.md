---
sidebar_position: 1.5
slug: /supported-databases
description: "VarSQL जिन डेटाबेस से जुड़ता है: H2, MySQL, MariaDB, Oracle, SQL Server, PostgreSQL, CUBRID, Tibero, DB2, Sybase, Derby, HSQLDB, SQLite, Firebird, ClickHouse और Altibase, और हर एक पर उपलब्ध सुविधाएँ।"
---

# समर्थित डेटाबेस

VarSQL नीचे दिए 16 डेटाबेस से JDBC के ज़रिए जुड़ता है। JDBC ड्राइवर वाला कोई भी दूसरा डेटाबेस **अन्य** प्रकार के रूप में दर्ज किया जा सकता है।

## हर डेटाबेस पर क्या काम करता है

| डेटाबेस | डिफ़ॉल्ट पोर्ट | ऑब्जेक्ट ब्राउज़र में दिखने वाले ऑब्जेक्ट | एक्ज़ीक्यूशन प्लान | मेटा DB |
| --- | --- | --- | --- | --- |
| H2 | - | टेबल, व्यू, फ़ंक्शन, इंडेक्स, ट्रिगर, सीक्वेंस | अनुमानित + वास्तविक | हाँ (अंतर्निहित, डिफ़ॉल्ट) |
| MySQL | 3306 | टेबल, व्यू, फ़ंक्शन, प्रोसीजर, इंडेक्स, ट्रिगर | अनुमानित + वास्तविक | हाँ |
| MariaDB | 3306 | टेबल, व्यू, फ़ंक्शन, प्रोसीजर, इंडेक्स, ट्रिगर, सीक्वेंस | अनुमानित + वास्तविक | हाँ |
| Oracle | 1521 | टेबल, व्यू, फ़ंक्शन, प्रोसीजर, इंडेक्स, ट्रिगर, सीक्वेंस, पैकेज | अनुमानित | हाँ |
| SQL Server | 1433 | टेबल, व्यू, फ़ंक्शन, प्रोसीजर, इंडेक्स, ट्रिगर, सीक्वेंस | अनुमानित | हाँ |
| PostgreSQL | 5432 | टेबल, व्यू, फ़ंक्शन, प्रोसीजर, इंडेक्स, ट्रिगर, सीक्वेंस | अनुमानित + वास्तविक | हाँ |
| CUBRID | 33000 | टेबल, व्यू, फ़ंक्शन, प्रोसीजर, इंडेक्स, ट्रिगर, सीक्वेंस | अनुमानित | हाँ |
| Tibero | 8629 | टेबल, व्यू, फ़ंक्शन, प्रोसीजर, इंडेक्स, ट्रिगर, सीक्वेंस, पैकेज | अनुमानित | - |
| DB2 | 50000 | टेबल, व्यू, फ़ंक्शन, प्रोसीजर, इंडेक्स, ट्रिगर, सीक्वेंस | - | - |
| Sybase ASE | 5000 | टेबल, व्यू, फ़ंक्शन, प्रोसीजर, इंडेक्स, ट्रिगर | अनुमानित | - |
| Derby | 1527 | टेबल, व्यू, फ़ंक्शन, प्रोसीजर, इंडेक्स, ट्रिगर, सीक्वेंस | - | - |
| HSQLDB | 9001 | टेबल, व्यू, फ़ंक्शन, प्रोसीजर, इंडेक्स, ट्रिगर, सीक्वेंस | - | - |
| SQLite | - | टेबल, व्यू, इंडेक्स, ट्रिगर | - | - |
| Firebird | 3050 | टेबल, व्यू, फ़ंक्शन, प्रोसीजर, इंडेक्स, ट्रिगर, सीक्वेंस | - | - |
| ClickHouse | 8123 | टेबल, व्यू | - | - |
| Altibase | 20300 | टेबल, व्यू, फ़ंक्शन, प्रोसीजर, इंडेक्स, ट्रिगर, सीक्वेंस | - | - |
| अन्य (कोई भी JDBC डेटाबेस) | - | टेबल, व्यू | - | - |

- **ऑब्जेक्ट ब्राउज़र में दिखने वाले ऑब्जेक्ट**: वर्कस्पेस में सूची के रूप में दिखने वाले ऑब्जेक्ट प्रकार। हर ऑब्जेक्ट की जानकारी और DDL देखी जा सकती है।
- **एक्ज़ीक्यूशन प्लान**: *अनुमानित* SQL चलाए बिना केवल प्लान दिखाता है। *वास्तविक* क्वेरी चलाकर दिखाता है कि असल में क्या हुआ। देखें [एक्ज़ीक्यूशन प्लान](/03-feature/user/13-execution-plan.md)।
- **मेटा DB**: VarSQL का अपना डेटा (उपयोगकर्ता, कनेक्शन, लॉग) इस डेटाबेस में रखा जा सकता है या नहीं। इसे सेटअप स्क्रीन पर चुना जाता है। देखें [पहली बार का सेटअप](/02-Installation/02-app-settings.md)।

हर डेटाबेस पर आप SQL लिख और चला सकते हैं, ग्रिड में नतीजे देख सकते हैं, डेटा निर्यात कर सकते हैं और टेबल DDL देख सकते हैं।

## JDBC ड्राइवर और URL

कनेक्शन दर्ज करते समय ड्राइवर क्लास VarSQL भरता है और URL आपके दिए सर्वर, पोर्ट और डेटाबेस नाम से बनता है। ड्राइवर jar आप एडमिन स्क्रीन में खुद अपलोड करते हैं। देखें [डेटाबेस कनेक्शन](/02-Installation/03-db-connection-setting.md)।

| डेटाबेस | ड्राइवर क्लास | URL प्रारूप |
| --- | --- | --- |
| H2 | `org.h2.Driver` | `jdbc:h2:{path or server}` |
| MySQL | `com.mysql.cj.jdbc.Driver` | `jdbc:mysql://{host}:{port}/{database}` |
| MariaDB | `org.mariadb.jdbc.Driver` | `jdbc:mariadb://{host}:{port}/{database}` |
| Oracle | `oracle.jdbc.OracleDriver` | `jdbc:oracle:thin:@{host}:{port}/{service}` |
| SQL Server | `com.microsoft.sqlserver.jdbc.SQLServerDriver` | `jdbc:sqlserver://{host}:{port};databaseName={database}` |
| PostgreSQL | `org.postgresql.Driver` | `jdbc:postgresql://{host}:{port}/{database}` |
| CUBRID | `cubrid.jdbc.driver.CUBRIDDriver` | `jdbc:cubrid:{host}:{port}:{database}:::` |
| Tibero | `com.tmax.tibero.jdbc.TbDriver` | `jdbc:tibero:thin:@{host}:{port}:{database}` |
| DB2 | `com.ibm.db2.jcc.DB2Driver` | `jdbc:db2://{host}:{port}/{database}` |
| Sybase ASE | `com.sybase.jdbc4.jdbc.SybDriver` | `jdbc:sybase:Tds:{host}:{port}?ServiceName={database}` |
| Derby | `org.apache.derby.client.ClientAutoloadedDriver` | `jdbc:derby://{host}:{port}/{database}` |
| HSQLDB | `org.hsqldb.jdbc.JDBCDriver` | `jdbc:hsqldb:hsql://{host}:{port}/{database}` |
| SQLite | `org.sqlite.JDBC` | `jdbc:sqlite:{file}` |
| Firebird | `org.firebirdsql.jdbc.FBDriver` | `jdbc:firebirdsql://{host}:{port}/{database}` |
| ClickHouse | `com.clickhouse.jdbc.ClickHouseDriver` | `jdbc:clickhouse://{host}:{port}/{database}` |
| Altibase | `Altibase.jdbc.driver.AltibaseDriver` | `jdbc:Altibase://{host}:{port}/{database}` |

सूची में MySQL (`com.mysql.jdbc.Driver`), Oracle (`oracle.jdbc.driver.OracleDriver`, SID वाला URL) और SQL Server 2000 की पुरानी ड्राइवर क्लास भी हैं।

## हर डेटाबेस के लिए नोट

- **SQL Server**: ऑब्जेक्ट स्कीमा (जैसे `dbo`) के अनुसार दिखते हैं। सीक्वेंस SQL Server 2012 और उसके बाद के संस्करणों में दिखते हैं।
- **SQLite**: इसमें स्कीमा नहीं होता, इसलिए `main` को स्कीमा माना जाता है। SQLite में फ़ंक्शन, प्रोसीजर और सीक्वेंस नहीं होते। `sqlite-jdbc` jar के साथ `slf4j-api` jar भी अपलोड करें।
- **Firebird**: इसमें स्कीमा नहीं होता (Firebird 5 तक)। सीक्वेंस का वर्तमान मान नहीं, शुरुआती मान दिखता है।
- **ClickHouse**: केवल टेबल और व्यू। ClickHouse में ट्रांज़ैक्शन नहीं होते, इसलिए टेबल डेटा संपादन उपलब्ध नहीं है। `clickhouse-jdbc-*-all` jar के साथ `slf4j-api` jar भी अपलोड करें।
- **Derby**: फ़ंक्शन और प्रोसीजर के आर्ग्युमेंट केवल DDL में दिखते हैं।
- **Altibase**: Altibase A+ Edition 7.3 पर जाँचा गया।
- **अन्य**: टेबल और व्यू मानक JDBC मेटाडेटा से पढ़े जाते हैं। ड्राइवर क्लास और URL खुद दर्ज करें।

## टेबल डेटा संपादन

किसी टेबल पर राइट-क्लिक करके **Edit data** चुनें और ग्रिड में पंक्तियाँ बदलें, जोड़ें या हटाएँ। यह ClickHouse को छोड़कर ऊपर के हर डेटाबेस पर उपलब्ध है। VarSQL पंक्ति को पहले डेटाबेस के रो आइडेंटिफ़ायर (Oracle और Tibero `ROWID`, PostgreSQL `ctid`, H2 `_ROWID_`) से, फिर प्राइमरी की से, फिर तुलना योग्य सभी कॉलम से खोजता है। सारे बदलाव एक ही ट्रांज़ैक्शन में लागू होते हैं: एक भी पंक्ति विफल हो तो सब कुछ वापस हो जाता है।

## जाँचे गए संस्करण

हाल में जोड़े गए डेटाबेस इन संस्करणों पर जाँचे गए: DB2 12.1, Derby 10.17, HSQLDB 2.7.4, SQLite 3.55, Firebird 5.0, ClickHouse 26.8, Altibase 7.3.

SQLite, Firebird, ClickHouse और Altibase, तथा DB2, Derby और HSQLDB का पूरा ऑब्जेक्ट समर्थन VarSQL 2.4.0 और उसके बाद के संस्करणों में है।
