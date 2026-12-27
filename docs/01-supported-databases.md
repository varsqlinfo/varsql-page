---
sidebar_position: 1.5
slug: /supported-databases
description: "Databases VarSQL connects to: H2, MySQL, MariaDB, Oracle, SQL Server, PostgreSQL, CUBRID, Tibero, DB2, Sybase, Derby, HSQLDB, SQLite, Firebird, ClickHouse and Altibase, with the features available on each."
---

# Supported databases

VarSQL connects to the 16 databases below through JDBC. Any other database with a JDBC driver can be registered as **Other**.

## What works on each database

| Database | Default port | Objects in the object browser | Execution plan | Meta DB |
| --- | --- | --- | --- | --- |
| H2 | - | Table, View, Function, Index, Trigger, Sequence | Estimated + actual | Yes (embedded, default) |
| MySQL | 3306 | Table, View, Function, Procedure, Index, Trigger | Estimated + actual | Yes |
| MariaDB | 3306 | Table, View, Function, Procedure, Index, Trigger, Sequence | Estimated + actual | Yes |
| Oracle | 1521 | Table, View, Function, Procedure, Index, Trigger, Sequence, Package | Estimated | Yes |
| SQL Server | 1433 | Table, View, Function, Procedure, Index, Trigger, Sequence | Estimated | Yes |
| PostgreSQL | 5432 | Table, View, Function, Procedure, Index, Trigger, Sequence | Estimated + actual | Yes |
| CUBRID | 33000 | Table, View, Function, Procedure, Index, Trigger, Sequence | Estimated | Yes |
| Tibero | 8629 | Table, View, Function, Procedure, Index, Trigger, Sequence, Package | Estimated | - |
| DB2 | 50000 | Table, View, Function, Procedure, Index, Trigger, Sequence | - | - |
| Sybase ASE | 5000 | Table, View, Function, Procedure, Index, Trigger | Estimated | - |
| Derby | 1527 | Table, View, Function, Procedure, Index, Trigger, Sequence | - | - |
| HSQLDB | 9001 | Table, View, Function, Procedure, Index, Trigger, Sequence | - | - |
| SQLite | - | Table, View, Index, Trigger | - | - |
| Firebird | 3050 | Table, View, Function, Procedure, Index, Trigger, Sequence | - | - |
| ClickHouse | 8123 | Table, View | - | - |
| Altibase | 20300 | Table, View, Function, Procedure, Index, Trigger, Sequence | - | - |
| Other (any JDBC database) | - | Table, View | - | - |

- **Objects in the object browser**: the object types listed in the workspace, each with its information and DDL.
- **Execution plan**: *Estimated* shows the plan without running the SQL. *Actual* runs the query and shows what really happened. See [Execution plan](/03-feature/user/13-execution-plan.md).
- **Meta DB**: whether VarSQL's own data (users, connections, logs) can be stored in this database. You choose it on the setup screen. See [First-time setup](/02-Installation/02-app-settings.md).

On every database you can write and run SQL, see results in the grid, export data and view table DDL.

## JDBC driver and URL

When you register a connection, VarSQL fills in the driver class and builds the URL from the server, port and database name you enter. You upload the driver jar yourself in the administrator screen. See [Database connection](/02-Installation/03-db-connection-setting.md).

| Database | Driver class | URL format |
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

Older driver classes are also listed for MySQL (`com.mysql.jdbc.Driver`), Oracle (`oracle.jdbc.driver.OracleDriver`, SID style URL) and SQL Server 2000.

## Notes for each database

- **SQL Server**: objects are listed by schema (such as `dbo`). Sequences appear on SQL Server 2012 and later.
- **SQLite**: has no schemas, so `main` is used as the schema. Functions, procedures and sequences do not exist in SQLite. Upload the `sqlite-jdbc` jar together with the `slf4j-api` jar.
- **Firebird**: has no schemas (up to Firebird 5). A sequence shows its start value, not the current value.
- **ClickHouse**: tables and views only. ClickHouse has no transactions, so table data editing is not available. Upload the `clickhouse-jdbc-*-all` jar together with the `slf4j-api` jar.
- **Derby**: function and procedure arguments are shown in the DDL only.
- **Altibase**: checked with Altibase A+ Edition 7.3.
- **Other**: tables and views are read through standard JDBC metadata. Enter the driver class and URL yourself.

## Editing table data

Right-click a table and choose **Edit data** to change, add or delete rows in a grid. It is available on every database above except ClickHouse. VarSQL finds the row by the database row identifier (Oracle and Tibero `ROWID`, PostgreSQL `ctid`, H2 `_ROWID_`), then by the primary key, then by comparing all comparable columns. All changes are applied in one transaction: if any row fails, everything is rolled back.

## Versions checked

The databases added most recently were checked on these versions: DB2 12.1, Derby 10.17, HSQLDB 2.7.4, SQLite 3.55, Firebird 5.0, ClickHouse 26.8, Altibase 7.3.

SQLite, Firebird, ClickHouse and Altibase, and the full object support for DB2, Derby and HSQLDB, are in VarSQL 2.4.0 and later.
