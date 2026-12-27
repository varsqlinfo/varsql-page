---
sidebar_position: 4
description: "VarSQL 에서 H2, MySQL, MariaDB, PostgreSQL, Oracle, Tibero, SQL Server, Sybase, CUBRID 의 SQL 실행계획 보기."
---

# 실행계획

SQL 도구 모음의 **실행계획** 버튼이나 편집기 우클릭 메뉴로 선택한 문장(없으면 전체)의 실행계획을 봅니다. 결과 패널의 **실행계획** 탭에 나옵니다.

![실행계획](/img/screens/execution-plan.png)

## 보는 방법

- DB 가 주는 형식에 따라 **트리**, **표**, **원문** 가운데 골라 봅니다.
- 테이블 전체 읽기 단계와 비용이 가장 큰 단계를 표시합니다.
- **실제 실행계획** 은 H2, MySQL, MariaDB, PostgreSQL 의 조회 문장에서 지원합니다.

## DB 별 방식

| DB | 방식 |
| --- | --- |
| H2 | `EXPLAIN [ANALYZE]` |
| MySQL | `EXPLAIN`, `EXPLAIN ANALYZE` |
| MariaDB | `EXPLAIN`, `ANALYZE` |
| PostgreSQL | `EXPLAIN (FORMAT JSON[, ANALYZE])` |
| Oracle, Tibero | `EXPLAIN PLAN` + `PLAN_TABLE` |
| SQL Server | `SET SHOWPLAN_ALL ON` |
| Sybase ASE | `SET SHOWPLAN ON` + `SET NOEXEC ON` |
| CUBRID | 드라이버의 query plan |

지원하지 않는 DB(DB2, Derby, HSQLDB, SQLite, Firebird, ClickHouse, Altibase, 기타)에서는 버튼과 탭이 보이지 않습니다. [지원 DB](/01-supported-databases.md) 참고.

## 안전 장치

- 실행계획은 버튼을 눌렀을 때만 구합니다. SQL 실행과 따로 동작합니다.
- 계획을 구한 뒤에는 항상 rollback 하고, 세션 설정은 되돌립니다.
- 문장마다 시간 제한(30초)이 있고, 한 DB 에 동시에 구할 수 있는 수를 제한합니다.
- 실행계획 요청은 SQL 로그와 통계에 남지 않습니다.
