---
sidebar_position: 1
description: "VarSQL 실행 문제 해결: Java 를 찾지 못할 때, Java 버전, 포트 충돌, 로그, 1.x 에서 올린 뒤 문제."
---

# 설치 후 실행 문제

## "Java was not found" 또는 "Java 21 or later is required"

`bin\start.bat`(Linux: `bin/start.sh`)은 시작하기 전에 Java 를 확인하고, 문제가 있으면 다음 메시지를 보여 주고 멈춥니다.

```
[VarSQL] Java was not found (PATH: java).
[VarSQL] Java 21 or later is required, but this is Java 17.0.9 (PATH: java).
```

가장 쉬운 방법은 Java 가 들어 있는 배포판을 쓰는 것입니다. Releases 에서 자기 시스템에 맞는 `-jre` 파일을 받습니다. [설치 및 시작](/02-Installation/01-app-installation.md)을 참고하세요. 설치한 Java 를 쓰려면 다음과 같이 합니다.

Java 21 이상을 설치하고 설정 파일에 그 폴더를 적습니다. VarSQL 만 그 Java 를 쓰므로 시스템의 Java 는 그대로 둘 수 있습니다.

```bat
rem Windows: bin\env.bat
set "VARSQL_JAVA_HOME=C:\Java\jdk-21"
```

```bash
# Linux / macOS: bin/env.sh
VARSQL_JAVA_HOME="/usr/lib/jvm/java-21-openjdk"
```

- `bin` 폴더가 아니라 JDK 폴더 자체를 적습니다.
- 메시지의 괄호 안은 그 Java 를 어디에서 찾았는지입니다: `VARSQL_JAVA_HOME in bin\env.bat`, `JAVA_HOME`, `PATH`. `VARSQL_JAVA_HOME` 으로 나오면 적은 폴더가 잘못된 것입니다.
- `bundled jre` 는 배포판의 `jre` 폴더에 든 Java 입니다.

### 환경 변수 JAVA_HOME 을 쓰려면

`VARSQL_JAVA_HOME` 이 비어 있으면 환경 변수 `JAVA_HOME` 을 씁니다. Windows 에서는 내 PC 우클릭 → 속성 → 고급 시스템 설정 → 환경 변수 → 새로 만들기.

- 변수 이름: `JAVA_HOME`
- 변수 값: Java 21 설치 경로. 예) `C:\Java\jdk-21`

![JAVA_HOME 설정](./img/c7427437-5575-4a12-951e-28c9a5c7fda9.png)

설정한 뒤 명령 프롬프트를 새로 열어 다시 시작합니다.

## 시작은 되는데 화면이 열리지 않을 때

- **1분쯤 기다리기**: 시작에는 1분쯤 걸립니다. 주소는 스크립트가 시작할 때 바로 표시되지만, 화면은 서버가 준비된 뒤에 열립니다.
- **주소**: `http://127.0.0.1:12345/varsql/`. 포트는 `bin/env.bat`(`bin/env.sh`)의 `VARSQL_PORT` 입니다.
- **포트 충돌**: 다른 프로그램이 그 포트를 쓰고 있으면 `VARSQL_PORT` 를 바꾸고 다시 시작합니다.
- **로그**: `varsql-home/logs` 에서 오류를 확인합니다. Linux 에서 백그라운드로 시작했을 때의 콘솔 출력은 `varsql-home/logs/console.log` 에 있습니다.

## Linux 에서 "Permission denied"

한 번만 실행 권한을 줍니다.

```bash
chmod +x bin/*.sh
```

## 강제 종료한 뒤 시작되지 않을 때

작업 관리자, `taskkill /F`, `kill -9` 로 끝내면 내부 DB 파일이 손상될 수 있습니다. 항상 `bin\stop.bat`(Linux: `bin/stop.sh`)으로 멈추고, 파일이 손상됐다면 백업해 둔 `varsql-home` 으로 되돌립니다.

## 1.x 에서 올린 뒤 시작되지 않을 때

1.x 의 내장 DB 파일은 2.0 에서 바로 열리지 않습니다. [버전 올리기](/02-Installation/05-upgrade.md#from-1x)를 참고하세요.
