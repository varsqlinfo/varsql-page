---
sidebar_position: 1
description: "VarSQL 실행 문제 해결: JAVA_HOME, Java 버전, 포트 충돌, 1.x 에서 올린 뒤 문제."
---

# 설치 후 실행 문제

## 시작할 때 JAVA_HOME / JRE_HOME 오류

Tomcat 포함 배포판을 `apache-tomcat/bin/startup.bat`(Linux: `startup.sh`)로 시작할 때 다음 메시지가 나오면 Java 위치를 찾지 못한 것입니다.

```
Neither the JAVA_HOME nor the JRE_HOME environment variable is defined
```

### Windows

내 PC 우클릭 → 속성 → 고급 시스템 설정 → 환경 변수 → 새로 만들기

- 변수 이름: `JAVA_HOME`
- 변수 값: Java 21 설치 경로. 예) `C:\Java\jdk-21`

![JAVA_HOME 설정](./img/c7427437-5575-4a12-951e-28c9a5c7fda9.png)

설정한 뒤 명령 프롬프트를 새로 열어 다시 시작합니다.

### Linux

```bash
export JAVA_HOME=/usr/lib/jvm/java-21-openjdk
```

### 시스템 Java 를 바꾸지 않고 VarSQL 만 다른 Java 로

`apache-tomcat/bin/setenv.bat`(Linux: `setenv.sh`)에 `JAVA_HOME` 을 지정하면 VarSQL 만 그 Java 를 씁니다.

## 시작은 되는데 화면이 열리지 않을 때

- **Java 버전**: `java -version` 이 21 이상인지 확인합니다. 2.0 은 Java 17 이하에서 실행되지 않습니다.
- **포트 충돌**: 8080 포트를 다른 프로그램이 쓰고 있으면 `apache-tomcat/conf/server.xml` 의 `Connector port` 를 바꿉니다.
- **로그**: `apache-tomcat/logs` 폴더의 로그에서 오류를 확인합니다.

## 1.x 에서 올린 뒤 시작되지 않을 때

1.x 의 내장 DB 파일은 2.0 에서 바로 열리지 않습니다. [버전 올리기](../02-Installation/05-upgrade.md#1x-에서-20-으로)를 참고하세요.
