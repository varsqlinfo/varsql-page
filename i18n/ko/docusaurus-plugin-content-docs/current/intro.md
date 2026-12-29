---
sidebar_position: 1
description: "VarSQL 은 오픈소스 웹 SQL 도구입니다. 지원 데이터베이스, 브라우저, 언어와 2.0 의 새 기능을 소개합니다."
---

# 소개

VarSQL 은 브라우저에서 쓰는 SQL 도구입니다. 개발자와 DBA 가 DB 클라이언트를 설치하지 않고 어디서나 DB 에 접속해 작업할 수 있고, 테이블 명세서나 코드처럼 반복해서 만드는 산출물을 쉽게 만들 수 있습니다. DB 접속 정보와 권한을 서버 한곳에서 관리하므로 DB 계정을 사용자에게 나눠 주지 않아도 됩니다.

![SQL 작업 화면](/img/screens/workspace-light.png)

## 2.0 에서 달라진 점

- 화면을 새로 만들었습니다(React). 밝은 테마와 어두운 테마를 지원합니다.
- [AI SQL 도우미](/03-feature/user/11-ai-sql-assistant.md): 말로 SQL 을 만들고, 고치고, 오류를 수정합니다.
- [ERD](/03-feature/user/12-erd.md): 스키마를 그림으로 보고, 수정 / 저장하고, 이력을 비교합니다.
- [실행계획](/03-feature/user/13-execution-plan.md): 트리 / 표 / 원문으로 보고 테이블 전체 읽기를 표시합니다.
- 서버는 Java 21, Spring Boot 3, Tomcat 10.1 기준입니다. [1.x 에서 올리는 방법](/02-Installation/05-upgrade.md)을 확인하세요.

## 지원 데이터베이스

- H2
- MySQL
- MariaDB
- Oracle
- SQL Server
- PostgreSQL
- CUBRID
- Tibero
- DB2
- Sybase ASE
- Derby
- HSQLDB
- SQLite
- Firebird
- ClickHouse
- Altibase

객체 종류, 실행계획 등 쓸 수 있는 기능은 DB 마다 다릅니다. [지원 DB](/01-supported-databases.md) 참고.

JDBC 드라이버는 관리자 화면에서 등록합니다. [DB 연결](/02-Installation/03-db-connection-setting.md)을 참고하세요.

## 지원 브라우저

- Chrome
- Edge
- Firefox
- Opera

## 화면 언어

한국어, 영어, 일본어, 중국어를 지원합니다. 로그인 화면이나 환경설정에서 바꿉니다.

## 내려받기 {#download}

VarSQL 은 [Releases](https://github.com/varsqlinfo/varsql/releases/latest) 에서 받습니다. 이름에 `-jre` 가 붙은 파일에는 Java 런타임이 들어 있어 Java 를 설치하지 않아도 됩니다. 자기 시스템에 맞는 파일을 고릅니다.

| 시스템 | 파일 | Java |
| --- | --- | --- |
| Windows (x64) | `varsql-<버전>-windows-x64-jre.zip` | 포함 |
| Linux (x64) | `varsql-<버전>-linux-x64-jre.tar.gz` | 포함 |
| Linux (ARM64) | `varsql-<버전>-linux-aarch64-jre.tar.gz` | 포함 |
| macOS (Apple 실리콘) | `varsql-<버전>-macos-aarch64-jre.tar.gz` | 포함 |
| macOS (Intel) | `varsql-<버전>-macos-x64-jre.tar.gz` | 포함 |
| 모든 시스템 (Java 가 없는 ZIP) | `varsql-<버전>.zip` | Java 21 이상이 설치되어 있어야 합니다 |
| 모든 시스템 (WAR, Tomcat 10.1 이상에도 사용) | `varsql-<버전>.war` | Java 21 이상이 설치되어 있어야 합니다 |

압축을 풀고 `bin\start.bat`(Windows) 또는 `bin/start.sh`(Linux, macOS)를 실행합니다. 시스템별 명령은 [설치 및 시작](/02-Installation/01-app-installation.md)에 있습니다. [Docker 이미지](/02-Installation/04-docker.md)도 있습니다.

## 다음 단계

1. [준비](/02-Installation/00-app-preparation.md)
2. [설치 및 시작](/02-Installation/01-app-installation.md) 또는 [Docker 로 실행](/02-Installation/04-docker.md)
3. [처음 설정](/02-Installation/02-app-settings.md)
4. [DB 연결](/02-Installation/03-db-connection-setting.md)
