---
sidebar_position: 4
description: "See SQL execution plans for H2, MySQL, MariaDB, PostgreSQL, Oracle, Tibero, SQL Server, Sybase and CUBRID in VarSQL."
---

# Execution plan

Press the **Execution plan** button on the SQL toolbar, or use the editor's right-click menu, to get the plan of the selected statements (or all of them). It appears in the **Execution plan** tab of the Result panel.

![Execution plan](/img/screens/execution-plan.png)

## Reading the plan

- Choose **Tree**, **Table** or **Raw**, depending on what the database provides.
- Full table scans and the most expensive step are marked.
- The **actual plan** is available for queries on H2, MySQL, MariaDB and PostgreSQL.

## How it is obtained

| Database | Method |
| --- | --- |
| H2 | `EXPLAIN [ANALYZE]` |
| MySQL | `EXPLAIN`, `EXPLAIN ANALYZE` |
| MariaDB | `EXPLAIN`, `ANALYZE` |
| PostgreSQL | `EXPLAIN (FORMAT JSON[, ANALYZE])` |
| Oracle, Tibero | `EXPLAIN PLAN` + `PLAN_TABLE` |
| SQL Server | `SET SHOWPLAN_ALL ON` |
| Sybase ASE | `SET SHOWPLAN ON` + `SET NOEXEC ON` |
| CUBRID | The driver's query plan |

On databases without support (DB2, Derby, HSQLDB, SQLite, Firebird, ClickHouse, Altibase and Other), the button and the tab are hidden. See [Supported databases](/01-supported-databases.md).

## Safeguards

- A plan is fetched only when you press the button, independently of running SQL.
- The work is always rolled back afterwards and session settings are restored.
- Each statement has a time limit (30 seconds) and the number of concurrent plan requests per database is limited.
- Plan requests are not recorded in SQL logs or statistics.
