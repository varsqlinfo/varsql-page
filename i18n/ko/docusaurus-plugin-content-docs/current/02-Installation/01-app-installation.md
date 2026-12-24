---
sidebar_position: 2
description: "VarSQL 설치 방법을 순서대로: 배포판 압축 풀기, env.bat / env.sh 에 Java 경로 설정, start.bat / start.sh 로 시작, 설치 화면 열기."
---

# 설치 및 시작

VarSQL 은 압축을 풀어 바로 실행하는 배포판으로 제공됩니다. Tomcat 을 따로 설치하지 않습니다. 웹 서버가 `varsql.war` 안에 들어 있습니다.

[Releases](https://github.com/varsqlinfo/varsql/releases/latest) 에는 릴리스마다 세 파일이 올라갑니다.

| 파일 | 내용 |
| --- | --- |
| `varsql-<버전>.zip` | VarSQL 과 기동 스크립트. 압축을 풀어 바로 실행합니다 |
| `varsql-<버전>.war` | war 만. `java -jar` 로 띄우거나 쓰던 Tomcat 10.1 이상에 넣을 때 |
| `varsql-<버전>.sha256` | 위 두 파일의 체크섬 |

## 1. 내려받아 압축 풀기

`varsql-<버전>.zip` 을 내려받아 원하는 위치에 압축을 풉니다. 경로에 공백이 없는 위치를 권장합니다.

```
varsql-<버전>/
├─ app/
│  └─ varsql.war            VarSQL. JDBC 드라이버 jar 도 이 폴더에 넣습니다
├─ bin/
│  ├─ env.bat, env.sh       설정: Java 경로, 설치 경로, 포트, JVM 옵션
│  ├─ start.bat, start.sh   시작
│  └─ stop.bat, stop.sh     종료
├─ licenses/                포함된 오픈소스 라이선스
├─ README.txt
├─ LICENSE.txt              Apache License 2.0
└─ THIRD-PARTY-LICENSES.txt
```

설치 경로인 `varsql-home` 폴더는 처음 시작할 때 `bin` 옆에 만들어집니다.

## 2. 시작

`bin` 폴더의 시작 스크립트를 실행합니다.

```bash
# Windows
bin\start.bat

# Linux / macOS
bin/start.sh
```

Java 를 찾으면 사용하는 Java, 설치 경로, 접속 주소가 표시됩니다. 서버는 1분쯤 뒤에 준비됩니다.

```
[VarSQL] java    : C:\Java\jdk-21\bin\java.exe (21.0.2)
[VarSQL] home    : C:\varsql\varsql-<버전>\varsql-home
[VarSQL] address : http://127.0.0.1:12345/varsql/
```

- **Windows**: 그 창에서 VarSQL 이 실행됩니다. 창을 닫지 않고 그대로 둡니다. `Ctrl+C` 로 닫으면 VarSQL 이 멈춥니다.
- **Linux / macOS**: `bin/start.sh` 는 백그라운드로 시작하고 바로 돌아옵니다. 터미널에서 직접 실행하려면 `bin/start.sh run` 을 씁니다(종료는 `Ctrl+C`).
- Linux 에서 `Permission denied` 가 나오면 한 번만 실행 권한을 줍니다: `chmod +x bin/*.sh`

## 3. Java 를 찾지 못할 때: Java 경로 설정 {#java-path}

시작 스크립트는 시작하기 전에 Java 버전을 확인합니다. Java 가 없거나 21 보다 낮으면 다음과 같은 안내를 보여 주고 멈춥니다.

```
[VarSQL] Java was not found (PATH: java).
[VarSQL] Install Java 21 or later, then open bin\env.bat and set its folder:
[VarSQL]     set "VARSQL_JAVA_HOME=C:\path\to\jdk-21"
```

```
[VarSQL] Java 21 or later is required, but this is Java 17.0.9 (PATH: java).
```

Java 21 이상을 설치한 뒤, 설정 파일을 메모장 같은 편집기로 열어 Java 가 설치된 폴더를 적습니다. `bin` 폴더가 아니라 JDK 폴더 자체를 적습니다.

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

저장하고 시작 스크립트를 다시 실행합니다. Java 는 `VARSQL_JAVA_HOME` → 환경 변수 `JAVA_HOME` → `PATH` 의 `java` 순서로 찾습니다. 시스템의 Java 가 이미 21 이상이면 `VARSQL_JAVA_HOME` 을 비워 두어도 됩니다.

## 4. 그 밖의 설정

다른 설정도 같은 파일에 있습니다. 시작하기 전에 바꿉니다.

| 이름 | 기본값 | 설명 |
| --- | --- | --- |
| `VARSQL_JAVA_HOME` | 비어 있음 | Java 21 이상이 설치된 폴더 |
| `VARSQL_HOME` | 비어 있음 | 설치 경로(설정, 내부 DB, 업로드 파일, 로그). 비우면 배포판 폴더의 `varsql-home` |
| `VARSQL_PORT` | `12345` | HTTP 포트. 다른 프로그램이 쓰고 있으면 바꿉니다 |
| `VARSQL_JAVA_OPTS` | `-Xms512m -Xmx2g` | 메모리 같은 JVM 옵션 |

```bat
rem bin\env.bat
set "VARSQL_HOME=D:\varsql-data"
set "VARSQL_PORT=18080"
```

접속 경로(`/varsql`)는 바꿀 수 없습니다.

## 5. 브라우저로 접속

```
http://127.0.0.1:12345/varsql/
```

`VARSQL_PORT` 를 바꿨다면 그 포트로 접속합니다. 처음에는 [설치 화면](/02-Installation/02-app-settings.md)이 나옵니다.

## 6. 종료

```bash
# Windows
bin\stop.bat

# Linux / macOS
bin/stop.sh
```

종료 스크립트는 VarSQL 이 내부 DB 를 디스크에 쓴 뒤 끝나게 합니다.

```
[VarSQL] stopped.
```

:::caution
작업 관리자, `taskkill /F`, `kill -9` 로 끝내지 마세요. 강제 종료는 내부 DB 파일을 손상시킬 수 있습니다.
:::

## war 만 사용 {#war-only}

### java -jar 로 실행

war 파일은 그대로 실행할 수 있습니다.

```bash
java -Dfile.encoding=UTF-8 -jar varsql-<버전>.war --server.port=12345 --server.servlet.context-path=/varsql
```

- 접속: `http://localhost:12345/varsql/`
- 설치 경로의 기본값은 홈 폴더의 `.varsql` 입니다. `-Dcom.varsql.resource.root=경로` 로 바꿉니다.

### 쓰던 Tomcat 에 배포

Tomcat 10.1 이상의 `webapps` 폴더에 `varsql.war` 라는 이름으로 넣고 Tomcat 을 시작합니다. Tomcat 9 이하에서는 실행되지 않습니다.

## 다음

[처음 설정](/02-Installation/02-app-settings.md)으로 이어집니다.
