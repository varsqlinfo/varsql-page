---
sidebar_position: 1.5
slug: /supported-databases
description: "VarSQL 可以连接的数据库(H2、MySQL、MariaDB、Oracle、SQL Server、PostgreSQL、CUBRID、Tibero、DB2、Sybase、Derby、HSQLDB、SQLite、Firebird、ClickHouse、Altibase)以及每种数据库可用的功能。"
---

# 支持的数据库

VarSQL 通过 JDBC 连接下面 16 种数据库。其他有 JDBC 驱动的数据库可以登记为 **其他** 类型。

## 各数据库可用的功能

| 数据库 | 默认端口 | 对象浏览中显示的对象 | 执行计划 | 元数据库 |
| --- | --- | --- | --- | --- |
| H2 | - | 表、视图、函数、索引、触发器、序列 | 预估 + 实际 | 可以(内置，默认) |
| MySQL | 3306 | 表、视图、函数、存储过程、索引、触发器 | 预估 + 实际 | 可以 |
| MariaDB | 3306 | 表、视图、函数、存储过程、索引、触发器、序列 | 预估 + 实际 | 可以 |
| Oracle | 1521 | 表、视图、函数、存储过程、索引、触发器、序列、包 | 预估 | 可以 |
| SQL Server | 1433 | 表、视图、函数、存储过程、索引、触发器、序列 | 预估 | 可以 |
| PostgreSQL | 5432 | 表、视图、函数、存储过程、索引、触发器、序列 | 预估 + 实际 | 可以 |
| CUBRID | 33000 | 表、视图、函数、存储过程、索引、触发器、序列 | 预估 | 可以 |
| Tibero | 8629 | 表、视图、函数、存储过程、索引、触发器、序列、包 | 预估 | - |
| DB2 | 50000 | 表、视图、函数、存储过程、索引、触发器、序列 | - | - |
| Sybase ASE | 5000 | 表、视图、函数、存储过程、索引、触发器 | 预估 | - |
| Derby | 1527 | 表、视图、函数、存储过程、索引、触发器、序列 | - | - |
| HSQLDB | 9001 | 表、视图、函数、存储过程、索引、触发器、序列 | - | - |
| SQLite | - | 表、视图、索引、触发器 | - | - |
| Firebird | 3050 | 表、视图、函数、存储过程、索引、触发器、序列 | - | - |
| ClickHouse | 8123 | 表、视图 | - | - |
| Altibase | 20300 | 表、视图、函数、存储过程、索引、触发器、序列 | - | - |
| 其他(任意 JDBC 数据库) | - | 表、视图 | - | - |

- **对象浏览中显示的对象**: 工作界面中以列表显示的对象类型，每个对象都可以查看信息和 DDL。
- **执行计划**: *预估* 不执行 SQL，只显示计划。*实际* 会执行查询语句并显示实际处理情况。参见 [执行计划](/03-feature/user/13-execution-plan.md)。
- **元数据库**: VarSQL 自身的数据(用户、连接信息、日志)能否保存在该数据库中。在安装界面中选择。参见 [首次设置](/02-Installation/02-app-settings.md)。

在所有数据库上都可以编写和执行 SQL、在表格中查看结果、导出数据、查看表 DDL。

## JDBC 驱动和 URL

登记连接时，驱动类由 VarSQL 填写，URL 由您输入的服务器、端口和数据库名生成。驱动 jar 需要在管理员界面中自行上传。参见 [数据库连接](/02-Installation/03-db-connection-setting.md)。

| 数据库 | 驱动类 | URL 格式 |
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

列表中还有 MySQL(`com.mysql.jdbc.Driver`)、Oracle(`oracle.jdbc.driver.OracleDriver`，SID 形式的 URL)和 SQL Server 2000 的旧驱动类。

## 各数据库的说明

- **SQL Server**: 选择模式(如 `dbo`)后查看对象。序列在 SQL Server 2012 及以上版本中显示。
- **SQLite**: 没有模式，使用 `main` 作为模式。SQLite 没有函数、存储过程和序列。驱动需要同时上传 `sqlite-jdbc` jar 和 `slf4j-api` jar。
- **Firebird**: 没有模式(到 Firebird 5 为止)。序列显示的是起始值，不是当前值。
- **ClickHouse**: 只显示表和视图。ClickHouse 没有事务，因此不能使用表数据编辑。驱动需要同时上传 `clickhouse-jdbc-*-all` jar 和 `slf4j-api` jar。
- **Derby**: 函数和存储过程的参数只在 DDL 中显示。
- **Altibase**: 已在 Altibase A+ Edition 7.3 上确认。
- **其他**: 通过 JDBC 标准元数据读取表和视图。驱动类和 URL 需要自行输入。

## 编辑表数据

右键单击表并选择 **修改数据**，就可以在表格中修改、添加和删除行。除 ClickHouse 外，上面的所有数据库都可以使用。VarSQL 依次按数据库的行标识(Oracle 和 Tibero 的 `ROWID`、PostgreSQL 的 `ctid`、H2 的 `_ROWID_`)、主键、所有可比较的列来定位行。所有修改在一个事务中提交，只要有一行失败就全部回滚。

## 已确认的版本

最近添加的数据库已在以下版本上确认: DB2 12.1、Derby 10.17、HSQLDB 2.7.4、SQLite 3.55、Firebird 5.0、ClickHouse 26.8、Altibase 7.3。

SQLite、Firebird、ClickHouse、Altibase，以及 DB2、Derby、HSQLDB 的完整对象支持包含在 VarSQL 2.4.0 及以上版本中。
