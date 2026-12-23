---
sidebar_position: 3
description: "VarSQL 설치 화면 안내: 관리자 계정, 사이트 설정, 메타 DB, 예제 DB."
---

# 처음 설정

처음 접속하면 설치 화면이 나옵니다. 몇 가지만 입력하면 끝납니다.

## 1. 시작

설치 경로를 확인하고 화면 언어를 고릅니다.

![설치 시작](/img/screens/setup-start.png)

## 2. 관리자 계정

처음 로그인할 관리자 계정을 만듭니다. 비밀번호는 3자 이상이고 숫자와 문자를 함께 써야 하며 아이디와 달라야 합니다.

## 3. 사이트 설정

| 항목 | 내용 |
| --- | --- |
| 데이터 경로 | 업로드 파일을 저장할 경로. 기본값은 설치 경로 |
| 문자셋 | 기본 `UTF-8` |
| 파일 보관 기간(일) | 내보내기 / 가져오기 파일을 보관하는 기간 |
| 메타 DB | VarSQL 자체 데이터(사용자, 접속 정보 등)를 저장할 DB. 기본은 내장 H2 |

### 메타 DB 를 H2 가 아닌 DB 로

기본값인 H2(내장)는 따로 준비할 것이 없습니다. 다른 DB 를 쓰려면 다음을 먼저 준비합니다.

- 비어 있는 DB(스키마)와 테이블 · 시퀀스를 만들 수 있는 계정
- JDBC 드라이버 jar 를 서버 클래스 경로(Tomcat 은 `lib`)에 넣고 서버를 시작

| 종류 | JDBC URL 예 |
| --- | --- |
| MySQL | `jdbc:mysql://localhost:3306/varsql` |
| MariaDB | `jdbc:mariadb://localhost:3306/varsql` |
| Oracle | `jdbc:oracle:thin:@localhost:1521/ORCLPDB1` |
| SQL Server | `jdbc:sqlserver://localhost:1433;databaseName=varsql;encrypt=false` |
| PostgreSQL | `jdbc:postgresql://localhost:5432/varsql` |
| CUBRID | `jdbc:cubrid:localhost:33000:varsql:::?charset=UTF-8` |
| Tibero | `jdbc:tibero:thin:@localhost:8629:tibero` |

:::caution
H2 가 아닌 메타 DB 는 아직 실제 DB 에서 충분히 검증되지 않았습니다. 운영에 쓰기 전에 시험 설치로 확인하세요.
:::

## 4. 예제 DB

SQL 을 바로 써 볼 수 있는 예제 DB(`testdb`)를 만들지 고릅니다.

## 5. 확인과 설치

입력한 내용을 확인하고 **설치** 를 누릅니다. 고칠 항목이 있으면 **수정** 으로 해당 단계로 돌아갑니다.

![설치 내용 확인](/img/screens/setup-confirm.png)

## 6. 서버 다시 시작

설치가 끝나면 서버를 다시 시작한 뒤 관리자 계정으로 로그인합니다.

![설치 완료](/img/screens/setup-done.png)

AI 기능을 쓰려면 로그인한 뒤 [AI 설정](../03-feature/admin/02-ai-settings.md)에서 API Key 를 등록합니다.
