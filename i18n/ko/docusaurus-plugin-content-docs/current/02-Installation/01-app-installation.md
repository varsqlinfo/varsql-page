---
sidebar_position: 2
description: "VarSQL 설치 방법: Tomcat 포함 배포판, java -jar 실행, 쓰던 Tomcat 10.1 에 배포."
---

# 설치 및 시작

[Releases](https://github.com/varsqlinfo/varsql/releases/latest) 에 릴리스마다 세 파일이 올라갑니다.

| 파일 | 내용 |
| --- | --- |
| `varsql-<버전>-tomcat.zip` | Tomcat 10.1 + VarSQL. 압축을 풀어 바로 실행합니다 |
| `varsql-<버전>.war` | war 만. 이미 쓰는 Tomcat 이 있거나 `java -jar` 로 실행할 때 |
| `varsql-<버전>.sha256` | 위 두 파일의 체크섬 |

## Tomcat 포함 배포판

1. `varsql-<버전>-tomcat.zip` 을 내려받아 압축을 풉니다. 경로에 공백이 없는 위치를 권장합니다.

   ```
   varsql-<버전>/
   ├─ apache-tomcat/     Tomcat 과 VarSQL(webapps/varsql.war)
   ├─ varsql-home/       설치 경로(설정, 내부 DB, 업로드 파일). 처음 실행할 때 채워집니다
   └─ README.txt
   ```

2. Java 21 이상이 설치되어 있고 `JAVA_HOME` 이 지정되어 있는지 확인합니다.

3. 시작합니다.

   ```bash
   # Windows
   apache-tomcat\bin\startup.bat

   # Linux
   apache-tomcat/bin/startup.sh
   ```

4. 브라우저에서 접속합니다. 처음에는 [설치 화면](./02-app-settings.md)이 나옵니다.

   ```
   http://127.0.0.1:8080/varsql/
   ```

5. 종료할 때는 `apache-tomcat/bin/shutdown.bat`(Linux: `shutdown.sh`)를 실행합니다.

### 설정 바꾸기

- **포트**: `apache-tomcat/conf/server.xml` 의 `Connector port` 를 바꿉니다.
- **설치 경로**: 다른 위치에 두려면 Tomcat 을 띄우기 전에 환경 변수 `VARSQL_HOME` 을 지정합니다. 경로에 공백이 없어야 합니다.

## war 만 사용

### java -jar 로 실행

war 는 그대로 실행할 수 있습니다.

```bash
java -Dfile.encoding=UTF-8 -jar varsql-<버전>.war --server.port=12345 --server.servlet.context-path=/varsql
```

- 접속: `http://localhost:12345/varsql/app/`
- 설치 경로의 기본값은 사용자 홈의 `.varsql` 입니다. `-Dcom.varsql.resource.root=경로` 로 바꿀 수 있습니다.

### 쓰던 Tomcat 에 배포

Tomcat 10.1 이상의 `webapps` 폴더에 `varsql.war` 라는 이름으로 넣고 Tomcat 을 시작합니다. Tomcat 9 이하에서는 동작하지 않습니다.

## 다음

[처음 설정](./02-app-settings.md)으로 이어집니다.
