---
sidebar_position: 2
description: "VarSQL 설치 방법을 순서대로: 배포판 압축 풀기, env.bat / env.sh 에 Java 경로 설정, start.bat / start.sh 로 시작, 설치 화면 열기."
---

# 설치 및 시작

VarSQL 은 압축을 풀어 바로 실행하는 배포판으로 제공됩니다. Tomcat 을 따로 설치하지 않습니다. 웹 서버가 `varsql.war` 안에 들어 있습니다.

[Releases](https://github.com/varsqlinfo/varsql/releases/latest) 에는 릴리스마다 다음 파일이 올라갑니다.

| 파일 | 내용 |
| --- | --- |
| `varsql-<버전>-<platform>-jre.zip` / `.tar.gz` | VarSQL 과 기동 스크립트에 Java 런타임(Eclipse Temurin 21 JRE)을 `jre` 폴더로 넣은 것. **Java 를 설치하지 않아도 됩니다.** 시스템마다 파일이 하나씩 있습니다 |
| `varsql-<버전>.zip` | VarSQL 과 기동 스크립트. Java 는 들어 있지 않습니다. Java 21 이상이 이미 설치된 시스템용 |
| `varsql-<버전>.war` | war 만. `java -jar` 로 띄우거나 쓰던 Tomcat 10.1 이상에 넣을 때. Java 21 이상이 필요합니다 |
| `varsql-<버전>.sha256` | 위 파일 전체의 SHA-256 체크섬 |

## 1. 내려받아 압축 풀기

시스템에 Java 가 없거나 버전이 낮으면 자기 시스템에 맞는 `-jre` 파일을 받습니다. Java 21 이상이 이미 설치되어 있으면 크기가 작은 `varsql-<버전>.zip` 을 어느 시스템에서나 쓸 수 있습니다.

| 시스템 | 파일 |
| --- | --- |
| Windows (x64) | `varsql-<버전>-windows-x64-jre.zip` |
| Linux (x64) | `varsql-<버전>-linux-x64-jre.tar.gz` |
| Linux (ARM64) | `varsql-<버전>-linux-aarch64-jre.tar.gz` |
| macOS (Apple 실리콘) | `varsql-<버전>-macos-aarch64-jre.tar.gz` |
| macOS (Intel) | `varsql-<버전>-macos-x64-jre.tar.gz` |
| Java 21 이상이 설치된 모든 시스템 | `varsql-<버전>.zip` |

원하는 위치에 압축을 풉니다. 경로에 공백이 없는 위치를 권장합니다. 어느 파일이든 `varsql-<버전>` 폴더로 풀립니다. 아래 명령의 `<버전>` 은 릴리스 번호(예: `2.8.0`)로 바꿉니다.

**Windows**

Releases 에서 파일을 받아 압축을 풉니다(마우스 오른쪽 버튼 → 압축 풀기). 명령 프롬프트에서는 다음과 같이 합니다.

```bat
curl.exe -LO https://github.com/varsqlinfo/varsql/releases/download/v<버전>/varsql-<버전>-windows-x64-jre.zip
tar -xf varsql-<버전>-windows-x64-jre.zip
```

**Linux**

ARM64 에서는 `linux-x64` 대신 `linux-aarch64` 를 씁니다. `uname -m` 으로 확인합니다(`x86_64` 또는 `aarch64`).

```bash
curl -LO https://github.com/varsqlinfo/varsql/releases/download/v<버전>/varsql-<버전>-linux-x64-jre.tar.gz
tar xzf varsql-<버전>-linux-x64-jre.tar.gz
```

**macOS**

Intel Mac 에서는 `macos-aarch64` 대신 `macos-x64` 를 씁니다. `uname -m` 으로 확인합니다(`arm64` 또는 `x86_64`).

```bash
curl -LO https://github.com/varsqlinfo/varsql/releases/download/v<버전>/varsql-<버전>-macos-aarch64-jre.tar.gz
tar xzf varsql-<버전>-macos-aarch64-jre.tar.gz
```

브라우저로 받은 파일에서 macOS 가 안에 든 Java 실행을 막으면 내려받은 표시를 한 번 지웁니다: `xattr -dr com.apple.quarantine varsql-<버전>`

**Java 가 없는 배포판(`varsql-<버전>.zip`)**: 어느 시스템에서나 같습니다. 압축을 풀고 Java 21 이상을 설치해 둡니다([3번](#java-path) 참고).

받은 파일을 확인하려면 SHA-256 값을 `varsql-<버전>.sha256` 에 있는 그 파일의 줄과 비교합니다.

```bash
# Windows
certutil -hashfile varsql-<버전>-windows-x64-jre.zip SHA256

# Linux
sha256sum varsql-<버전>-linux-x64-jre.tar.gz

# macOS
shasum -a 256 varsql-<버전>-macos-aarch64-jre.tar.gz
```

```
varsql-<버전>/
├─ app/
│  └─ varsql.war            VarSQL. JDBC 드라이버 jar 도 이 폴더에 넣습니다
├─ bin/
│  ├─ env.bat, env.sh       설정: Java 경로, 설치 경로, 포트, JVM 옵션
│  ├─ start.bat, start.sh   시작
│  └─ stop.bat, stop.sh     종료
├─ jre/                     Java 런타임 (-jre 파일에만 있습니다)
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
[VarSQL] Install Java 21 or later (or use the VarSQL package that includes a JRE), then open bin\env.bat and set its folder:
[VarSQL]     set "VARSQL_JAVA_HOME=C:\path\to\jdk-21"
```

```
[VarSQL] Java 21 or later is required, but this is Java 17.0.9 (PATH: java).
```

해결 방법은 두 가지입니다.

- **Java 가 들어 있는 배포판 쓰기**: 자기 시스템에 맞는 `-jre` 파일을 받습니다(1번). 설치할 것이 없습니다.
- **Java 21 이상 설치하기**:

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

[Adoptium](https://adoptium.net/temurin/releases/?version=21) 에서 설치 파일을 받아도 됩니다.

설치한 Java 가 `PATH` 의 `java` 가 아니면, 설정 파일을 메모장 같은 편집기로 열어 Java 가 설치된 폴더를 적습니다. `bin` 폴더가 아니라 JDK 폴더 자체를 적습니다.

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

저장하고 시작 스크립트를 다시 실행합니다. Java 는 `VARSQL_JAVA_HOME` → 배포판의 `jre` 폴더(`-jre` 파일) → 환경 변수 `JAVA_HOME` → `PATH` 의 `java` 순서로 찾습니다. `VARSQL_JAVA_HOME` 이 비어 있어도 나머지 중 하나가 Java 21 이상이면 설정할 것이 없습니다.

## 4. 그 밖의 설정

다른 설정도 같은 파일에 있습니다. 시작하기 전에 바꿉니다.

| 이름 | 기본값 | 설명 |
| --- | --- | --- |
| `VARSQL_JAVA_HOME` | 비어 있음 | Java 21 이상이 설치된 폴더. 비우면 배포판의 `jre` 폴더, 그다음 `JAVA_HOME`, 그다음 `PATH` 의 `java` |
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

## 함께 들어 있는 Java 런타임 {#bundled-jre}

`-jre` 파일에는 수정하지 않은 Eclipse Temurin 21 JRE 가 `jre` 폴더에 들어 있습니다. VarSQL 만 이 Java 를 씁니다. 시스템에 설치되는 것은 없고 `PATH` 도 바뀌지 않습니다.

- **다른 Java 쓰기**: `VARSQL_JAVA_HOME` 에 그 폴더를 적거나 `jre` 폴더를 지웁니다.
- **Java 보안 패치**: 새 VarSQL 배포판의 `jre` 폴더로 바꾸거나, 직접 관리하는 Java 를 `VARSQL_JAVA_HOME` 에 지정합니다.
- **라이선스**: 런타임은 VarSQL 과 별개의 프로그램이며 GNU GPL v2 + Classpath Exception 을 따릅니다. `licenses/JRE-NOTICE.txt` 와 런타임의 `legal` 폴더를 참고하세요.

## war 만 사용 {#war-only}

### java -jar 로 실행

war 파일은 그대로 실행할 수 있습니다.

```bash
java -Dfile.encoding=UTF-8 -jar varsql-<버전>.war --server.port=12345 --server.servlet.context-path=/varsql
```

war 파일에는 Java 가 들어 있지 않으므로 Java 21 이상이 설치되어 있어야 합니다([시스템별 설치 명령](#java-path)). Java 를 설치하지 않고 실행하려면 `java` 자리에 `-jre` 배포판의 Java 를 씁니다: `varsql-<버전>/jre/bin/java` (Windows: `jre\bin\java.exe`, macOS: `jre/Contents/Home/bin/java`).

- 접속: `http://localhost:12345/varsql/`
- 설치 경로의 기본값은 홈 폴더의 `.varsql` 입니다. `-Dcom.varsql.resource.root=경로` 로 바꿉니다.

### 쓰던 Tomcat 에 배포

Tomcat 10.1 이상의 `webapps` 폴더에 `varsql.war` 라는 이름으로 넣고 Tomcat 을 시작합니다. Tomcat 9 이하에서는 실행되지 않습니다.

## 다음

[처음 설정](/02-Installation/02-app-settings.md)으로 이어집니다.
