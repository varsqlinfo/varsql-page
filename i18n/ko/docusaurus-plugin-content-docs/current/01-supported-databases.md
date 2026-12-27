---
sidebar_position: 1.5
slug: /supported-databases
description: "VarSQL 이 접속할 수 있는 DB(H2, MySQL, MariaDB, Oracle, SQL Server, PostgreSQL, CUBRID, Tibero, DB2, Sybase, Derby, HSQLDB, SQLite, Firebird, ClickHouse, Altibase)와 DB 별로 쓸 수 있는 기능."
---

# 지원 DB

VarSQL 은 아래 16 개 DB 에 JDBC 로 접속합니다. 그 밖에 JDBC 드라이버가 있는 DB 는 **기타** 유형으로 등록할 수 있습니다.

## DB 별로 되는 기능

| DB | 기본 포트 | 객체 탐색에 나오는 객체 | 실행계획 | 메타 DB |
| --- | --- | --- | --- | --- |
| H2 | - | 테이블, 뷰, 함수, 인덱스, 트리거, 시퀀스 | 예상 + 실제 | 가능 (내장, 기본) |
| MySQL | 3306 | 테이블, 뷰, 함수, 프로시저, 인덱스, 트리거 | 예상 + 실제 | 가능 |
| MariaDB | 3306 | 테이블, 뷰, 함수, 프로시저, 인덱스, 트리거, 시퀀스 | 예상 + 실제 | 가능 |
| Oracle | 1521 | 테이블, 뷰, 함수, 프로시저, 인덱스, 트리거, 시퀀스, 패키지 | 예상 | 가능 |
| SQL Server | 1433 | 테이블, 뷰, 함수, 프로시저, 인덱스, 트리거, 시퀀스 | 예상 | 가능 |
| PostgreSQL | 5432 | 테이블, 뷰, 함수, 프로시저, 인덱스, 트리거, 시퀀스 | 예상 + 실제 | 가능 |
| CUBRID | 33000 | 테이블, 뷰, 함수, 프로시저, 인덱스, 트리거, 시퀀스 | 예상 | 가능 |
| Tibero | 8629 | 테이블, 뷰, 함수, 프로시저, 인덱스, 트리거, 시퀀스, 패키지 | 예상 | - |
| DB2 | 50000 | 테이블, 뷰, 함수, 프로시저, 인덱스, 트리거, 시퀀스 | - | - |
| Sybase ASE | 5000 | 테이블, 뷰, 함수, 프로시저, 인덱스, 트리거 | 예상 | - |
| Derby | 1527 | 테이블, 뷰, 함수, 프로시저, 인덱스, 트리거, 시퀀스 | - | - |
| HSQLDB | 9001 | 테이블, 뷰, 함수, 프로시저, 인덱스, 트리거, 시퀀스 | - | - |
| SQLite | - | 테이블, 뷰, 인덱스, 트리거 | - | - |
| Firebird | 3050 | 테이블, 뷰, 함수, 프로시저, 인덱스, 트리거, 시퀀스 | - | - |
| ClickHouse | 8123 | 테이블, 뷰 | - | - |
| Altibase | 20300 | 테이블, 뷰, 함수, 프로시저, 인덱스, 트리거, 시퀀스 | - | - |
| 기타 (그 밖의 JDBC DB) | - | 테이블, 뷰 | - | - |

- **객체 탐색에 나오는 객체**: 작업 화면에서 목록으로 보이는 객체 종류입니다. 객체마다 정보와 DDL 을 볼 수 있습니다.
- **실행계획**: *예상* 은 SQL 을 실행하지 않고 계획만 봅니다. *실제* 는 조회 문장을 실행해서 실제로 처리한 내용을 봅니다. [실행계획](/03-feature/user/13-execution-plan.md) 참고.
- **메타 DB**: VarSQL 자체 데이터(사용자, 접속 정보, 로그)를 이 DB 에 저장할 수 있는지입니다. 설치 화면에서 고릅니다. [처음 설정](/02-Installation/02-app-settings.md) 참고.

모든 DB 에서 SQL 작성과 실행, 결과 그리드, 데이터 내보내기, 테이블 DDL 보기를 쓸 수 있습니다.

## JDBC 드라이버와 URL

접속 정보를 등록할 때 드라이버 클래스는 VarSQL 이 채우고, URL 은 입력한 서버 · 포트 · DB 이름으로 만듭니다. 드라이버 jar 는 관리자 화면에서 직접 올립니다. [DB 연결](/02-Installation/03-db-connection-setting.md) 참고.

| DB | 드라이버 클래스 | URL 형식 |
| --- | --- | --- |
| H2 | `org.h2.Driver` | `jdbc:h2:{path or server}` |
| MySQL | `com.mysql.cj.jdbc.Driver` | `jdbc:mysql://{host}:{port}/{database}` |
| MariaDB | `org.mariadb.jdbc.Driver` | `jdbc:mariadb://{host}:{port}/{database}` |
| Oracle | `oracle.jdbc.OracleDriver` | `jdbc:oracle:thin:@{host}:{port}/{service}` |
| SQL Server | `com.microsoft.sqlserver.jdbc.SQLServerDriver` | `jdbc:sqlserver://{host}:{port};databaseName={database}` |
| PostgreSQL | `org.postgresql.Driver` | `jdbc:postgresql://{host}:{port}/{database}` |
| CUBRID | `cubrid.jdbc.driver.CUBRIDDriver` | `jdbc:cubrid:{host}:{port}:{database}:::` |
| Tibero | `com.tmax.tibero.jdbc.TbDriver` | `jdbc:tibero:thin:@{host}:{port}:{database}` |
| DB2 | `com.ibm.db2.jcc.DB2Driver` | `jdbc:db2://{host}:{port}/{database}` |
| Sybase ASE | `com.sybase.jdbc4.jdbc.SybDriver` | `jdbc:sybase:Tds:{host}:{port}?ServiceName={database}` |
| Derby | `org.apache.derby.client.ClientAutoloadedDriver` | `jdbc:derby://{host}:{port}/{database}` |
| HSQLDB | `org.hsqldb.jdbc.JDBCDriver` | `jdbc:hsqldb:hsql://{host}:{port}/{database}` |
| SQLite | `org.sqlite.JDBC` | `jdbc:sqlite:{file}` |
| Firebird | `org.firebirdsql.jdbc.FBDriver` | `jdbc:firebirdsql://{host}:{port}/{database}` |
| ClickHouse | `com.clickhouse.jdbc.ClickHouseDriver` | `jdbc:clickhouse://{host}:{port}/{database}` |
| Altibase | `Altibase.jdbc.driver.AltibaseDriver` | `jdbc:Altibase://{host}:{port}/{database}` |

MySQL(`com.mysql.jdbc.Driver`), Oracle(`oracle.jdbc.driver.OracleDriver`, SID 방식 URL), SQL Server 2000 용 예전 드라이버 클래스도 목록에 있습니다.

## DB 별 참고 사항

- **SQL Server**: 스키마(`dbo` 등)를 골라 객체를 봅니다. 시퀀스는 SQL Server 2012 이상에서 나옵니다.
- **SQLite**: 스키마가 없어 `main` 을 스키마로 씁니다. 함수 · 프로시저 · 시퀀스는 SQLite 에 없습니다. 드라이버는 `sqlite-jdbc` jar 와 `slf4j-api` jar 를 함께 올립니다.
- **Firebird**: 스키마가 없습니다(Firebird 5 까지). 시퀀스는 현재 값이 아니라 시작 값을 보여 줍니다.
- **ClickHouse**: 테이블과 뷰만 나옵니다. 트랜잭션이 없어 테이블 데이터 수정은 쓸 수 없습니다. 드라이버는 `clickhouse-jdbc-*-all` jar 와 `slf4j-api` jar 를 함께 올립니다.
- **Derby**: 함수 · 프로시저의 인자는 DDL 에만 나옵니다.
- **Altibase**: Altibase A+ Edition 7.3 에서 확인했습니다.
- **기타**: 테이블과 뷰를 JDBC 표준 메타 정보로 읽습니다. 드라이버 클래스와 URL 은 직접 입력합니다.

## 테이블 데이터 수정

테이블을 오른쪽 클릭해 **데이터 수정** 을 고르면 그리드에서 행을 고치고, 추가하고, 지울 수 있습니다. ClickHouse 를 뺀 위의 모든 DB 에서 됩니다. 행은 DB 의 행 식별자(Oracle · Tibero `ROWID`, PostgreSQL `ctid`, H2 `_ROWID_`), primary key, 비교할 수 있는 모든 컬럼 순서로 찾습니다. 바꾼 내용은 한 트랜잭션으로 반영하며, 한 행이라도 실패하면 모두 되돌립니다.

## 확인한 버전

최근에 추가한 DB 는 다음 버전에서 확인했습니다. DB2 12.1, Derby 10.17, HSQLDB 2.7.4, SQLite 3.55, Firebird 5.0, ClickHouse 26.8, Altibase 7.3.

SQLite, Firebird, ClickHouse, Altibase 와 DB2 · Derby · HSQLDB 의 전체 객체 지원은 VarSQL 2.4.0 부터 들어 있습니다.
