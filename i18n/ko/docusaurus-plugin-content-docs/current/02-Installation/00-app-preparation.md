---
sidebar_position: 1
description: "VarSQL 설치 전 준비: Java 21, 그리고 Tomcat 포함 배포판 / war / Docker 중 실행 방식 고르기."
---

# 준비

## Java 21 이상

VarSQL 2.0 은 Java 21 이상에서 실행됩니다. Docker 로 실행하면 Java 를 따로 설치하지 않아도 됩니다.

버전 확인

```bash
java -version
```

Tomcat 포함 배포판은 환경 변수 `JAVA_HOME` 으로 Java 를 찾습니다. 설정 방법은 [설치 후 실행 문제](../09-Troubleshooting/00-window-java-path.md)를 참고하세요.

## 실행 방식 고르기

| 방식 | 필요한 것 | 안내 |
| --- | --- | --- |
| Tomcat 포함 배포판 | Java 21 | [설치 및 시작](./01-app-installation.md) |
| war 만 사용 | Java 21, (선택) Tomcat 10.1 이상 | [설치 및 시작](./01-app-installation.md#war-만-사용) |
| Docker | Docker | [Docker 로 실행](./04-docker.md) |

## 저장 공간

설정, 내부 DB, 업로드 / 내보내기 파일은 **설치 경로** 한 곳에 쌓입니다. 버전을 올릴 때 이 폴더를 그대로 두면 데이터가 유지되므로, 지워지지 않는 위치에 두고 주기적으로 백업하세요.
