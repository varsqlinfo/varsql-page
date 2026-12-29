---
sidebar_position: 1
description: "VarSQL 설치 전 준비: Java 21, 그리고 실행형 배포판 / war / Docker 중 실행 방식 고르기."
---

# 준비

## Java 21 이상

VarSQL 2.0 은 Java 21 이상에서 실행됩니다. 직접 설치하지 않아도 됩니다. 이름에 `-jre` 가 붙은 배포판에는 Java 런타임이 들어 있고, Docker 이미지에도 들어 있습니다. Java 가 없는 배포판과 war 만 설치된 Java 가 필요합니다.

버전 확인:

```bash
java -version
```

시스템의 Java 를 바꾸지 않아도 됩니다. `PATH` 의 `java` 가 낮은 버전이면 `bin/env.bat`(Linux: `bin/env.sh`)에 Java 21 이 설치된 폴더를 적으면 VarSQL 만 그 Java 를 씁니다. [설치 및 시작](/02-Installation/01-app-installation.md#java-path)을 참고하세요.

## 실행 방식 고르기

| 방식 | 필요한 것 | 안내 |
| --- | --- | --- |
| Java 포함 배포판(권장) | 없음 | [설치 및 시작](/02-Installation/01-app-installation.md) |
| Java 가 없는 배포판 | Java 21 | [설치 및 시작](/02-Installation/01-app-installation.md) |
| war 만 사용 | Java 21, (선택) Tomcat 10.1 이상 | [설치 및 시작](/02-Installation/01-app-installation.md#war-only) |
| Docker | Docker | [Docker 로 실행](/02-Installation/04-docker.md) |

실행형 배포판은 Tomcat 이 필요 없습니다. 웹 서버가 `varsql.war` 안에 들어 있습니다.

## 저장 공간

설정, 내부 DB, 업로드·내보내기 파일, 로그는 모두 **설치 경로**(`varsql-home`) 한 곳에 저장됩니다. 버전을 올릴 때 이 폴더만 유지하면 데이터가 그대로 남으므로, 지워지지 않는 위치에 두고 주기적으로 백업하세요.
