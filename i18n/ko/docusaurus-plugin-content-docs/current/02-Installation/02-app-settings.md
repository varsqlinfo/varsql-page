---
sidebar_position: 3
description: "VarSQL 설치 화면을 순서대로: 화면 언어, 관리자 계정, 사이트 설정, 메타 DB 와 JDBC 드라이버 업로드, 예제 DB, 설치, 서버 다시 시작."
---

# 처음 설정

`http://127.0.0.1:12345/varsql/` 에 처음 접속하면 설치 화면이 나옵니다. 네 단계이고 몇 가지만 입력하면 됩니다.

## 1. 시작

설치 경로를 확인하고 화면 언어(한국어, English, 日本語, 中文)를 고른 뒤 **설치 시작**을 누릅니다. 설치 경로는 `varsql-home` 폴더, 또는 `VARSQL_HOME` 에 적은 폴더입니다.

![설치 시작](/img/screens/setup/ko/1-start.png)

## 2. 관리자 계정

처음 로그인할 관리자 계정을 만듭니다.

- **아이디**, **이름**, **이메일**
- **비밀번호**: 3자 이상, 숫자와 문자를 함께 쓰고, 아이디와 달라야 합니다

![관리자 계정](/img/screens/setup/ko/2-account.png)

## 3. 사이트 설정

| 항목 | 설명 |
| --- | --- |
| 데이터 경로 | 업로드 파일을 저장할 경로. 기본값은 설치 경로 |
| 문자셋 | 기본 `UTF-8` |
| 파일 보관 기간(일) | 내보내기 / 가져오기 파일을 보관하는 기간 |
| 메타 DB 유형 | VarSQL 자체 데이터(사용자, DB 연결 정보 등)를 저장할 DB. 기본은 내장 H2 |

![사이트 설정](/img/screens/setup/ko/3-site.png)

기본값인 **H2 (내장)** 은 따로 준비할 것이 없습니다. **다음**을 누릅니다.

### 메타 DB 를 H2 가 아닌 DB 로

VarSQL 자체 데이터를 MySQL, MariaDB, Oracle, SQL Server, PostgreSQL, CUBRID, Tibero 에 둘 수 있습니다. 빈 DB(스키마)와 테이블·시퀀스를 만들 수 있는 계정을 미리 준비합니다.

1. **메타 DB 유형**에서 DB 를 고릅니다. **(드라이버 없음)** 이 붙은 유형은 서버에 그 JDBC 드라이버가 아직 없다는 뜻입니다.
2. 드라이버 jar 파일을 고르고 **드라이버 올리기**를 누릅니다. 서버를 다시 시작하지 않고 이어서 설치할 수 있습니다. 파일은 `varsql-home/jdbcDriver/meta` 에 저장됩니다.
3. JDBC URL, DB 계정, 비밀번호를 입력합니다.

![메타 DB 와 JDBC 드라이버 올리기](/img/screens/setup/ko/3-metadb.png)

드라이버를 직접 넣으려면 jar 를 배포판의 `app` 폴더(`varsql.war` 옆)에 넣고 VarSQL 을 다시 시작합니다. 쓰던 Tomcat 에 배포했다면 Tomcat 의 `lib` 폴더에 넣습니다.

| 유형 | JDBC URL 예 |
| --- | --- |
| MySQL | `jdbc:mysql://localhost:3306/varsql` |
| MariaDB | `jdbc:mariadb://localhost:3306/varsql` |
| Oracle | `jdbc:oracle:thin:@localhost:1521/ORCLPDB1` |
| SQL Server | `jdbc:sqlserver://localhost:1433;databaseName=varsql;encrypt=false` |
| PostgreSQL | `jdbc:postgresql://localhost:5432/varsql` |
| CUBRID | `jdbc:cubrid:localhost:33000:varsql:::?charset=UTF-8` |
| Tibero | `jdbc:tibero:thin:@localhost:8629:tibero` |

:::caution
H2 가 아닌 메타 DB 는 아직 실제 서버에서 충분히 검증되지 않았습니다. 운영에 쓰기 전에 시험 설치로 먼저 확인하세요.
:::

## 4. 예제 DB

SQL 을 바로 써 볼 수 있는 예제 DB(`testdb`)를 만들지 고릅니다.

![예제 DB](/img/screens/setup/ko/4-example.png)

## 5. 확인과 설치

입력한 내용을 확인하고 **설치**를 누릅니다. 고칠 것이 있으면 **수정**으로 해당 단계로 돌아갑니다. 설치는 1~2분 걸리고 진행 상황이 단계별로 표시됩니다.

![설치 내용 확인](/img/screens/setup/ko/5-confirm.png)

## 6. 서버 다시 시작

설치가 끝나면 설치한 설정으로 동작하도록 VarSQL 을 다시 시작합니다.

```bash
# Windows
bin\stop.bat
bin\start.bat

# Linux / macOS
bin/stop.sh
bin/start.sh
```

1분쯤 기다린 뒤 설치 화면의 **다시 시작 확인**을 누르거나 `http://127.0.0.1:12345/varsql/` 에 다시 접속합니다. 로그인 화면이 나오면 관리자 계정으로 로그인합니다.

## 7. 로그인한 뒤

- **DB 열기**: 로그인한 직후에는 열린 데이터베이스가 없습니다. 위쪽의 **데이터베이스 선택**에서 `testdb` 를 고릅니다. 작업 화면이 열리고 바로 SQL 을 실행할 수 있습니다.
- **DB 와 사용자 추가**: 관리자가 [DB 와 매니저 관리](../03-feature/admin/01-database-and-manager.md)에서 DB 를 등록하고, 매니저가 [사용자 관리](../03-feature/manager/02-user-management.md)에서 사용자를 승인합니다.
- **AI 기능**: [AI 설정](../03-feature/admin/02-ai-settings.md)에서 API Key 를 등록합니다.
