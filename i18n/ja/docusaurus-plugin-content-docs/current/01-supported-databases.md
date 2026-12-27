---
sidebar_position: 1.5
slug: /supported-databases
description: "VarSQL が接続できる DB(H2、MySQL、MariaDB、Oracle、SQL Server、PostgreSQL、CUBRID、Tibero、DB2、Sybase、Derby、HSQLDB、SQLite、Firebird、ClickHouse、Altibase)と、DB ごとに使える機能。"
---

# 対応データベース

VarSQL は下の 16 種類の DB に JDBC で接続します。そのほか JDBC ドライバーのある DB は **その他** として登録できます。

## DB ごとに使える機能

| DB | 既定ポート | オブジェクト一覧に出るオブジェクト | 実行計画 | メタ DB |
| --- | --- | --- | --- | --- |
| H2 | - | テーブル、ビュー、関数、インデックス、トリガー、シーケンス | 予測 + 実際 | 可(内蔵、既定) |
| MySQL | 3306 | テーブル、ビュー、関数、プロシージャ、インデックス、トリガー | 予測 + 実際 | 可 |
| MariaDB | 3306 | テーブル、ビュー、関数、プロシージャ、インデックス、トリガー、シーケンス | 予測 + 実際 | 可 |
| Oracle | 1521 | テーブル、ビュー、関数、プロシージャ、インデックス、トリガー、シーケンス、パッケージ | 予測 | 可 |
| SQL Server | 1433 | テーブル、ビュー、関数、プロシージャ、インデックス、トリガー、シーケンス | 予測 | 可 |
| PostgreSQL | 5432 | テーブル、ビュー、関数、プロシージャ、インデックス、トリガー、シーケンス | 予測 + 実際 | 可 |
| CUBRID | 33000 | テーブル、ビュー、関数、プロシージャ、インデックス、トリガー、シーケンス | 予測 | 可 |
| Tibero | 8629 | テーブル、ビュー、関数、プロシージャ、インデックス、トリガー、シーケンス、パッケージ | 予測 | - |
| DB2 | 50000 | テーブル、ビュー、関数、プロシージャ、インデックス、トリガー、シーケンス | - | - |
| Sybase ASE | 5000 | テーブル、ビュー、関数、プロシージャ、インデックス、トリガー | 予測 | - |
| Derby | 1527 | テーブル、ビュー、関数、プロシージャ、インデックス、トリガー、シーケンス | - | - |
| HSQLDB | 9001 | テーブル、ビュー、関数、プロシージャ、インデックス、トリガー、シーケンス | - | - |
| SQLite | - | テーブル、ビュー、インデックス、トリガー | - | - |
| Firebird | 3050 | テーブル、ビュー、関数、プロシージャ、インデックス、トリガー、シーケンス | - | - |
| ClickHouse | 8123 | テーブル、ビュー | - | - |
| Altibase | 20300 | テーブル、ビュー、関数、プロシージャ、インデックス、トリガー、シーケンス | - | - |
| その他(任意の JDBC DB) | - | テーブル、ビュー | - | - |

- **オブジェクト一覧に出るオブジェクト**: 作業画面に一覧で表示されるオブジェクトの種類です。それぞれ情報と DDL を見られます。
- **実行計画**: *予測* は SQL を実行せずに計画だけを表示します。*実際* は照会文を実行して、実際の処理内容を表示します。[実行計画](/03-feature/user/13-execution-plan.md) を参照。
- **メタ DB**: VarSQL 自身のデータ(ユーザー、接続情報、ログ)をこの DB に保存できるかどうかです。セットアップ画面で選びます。[初期設定](/02-Installation/02-app-settings.md) を参照。

すべての DB で、SQL の作成と実行、結果グリッド、データのエクスポート、テーブル DDL の表示が使えます。

## JDBC ドライバーと URL

接続を登録するとき、ドライバークラスは VarSQL が入力し、URL は入力したサーバー・ポート・DB 名から作ります。ドライバーの jar は管理者画面で自分でアップロードします。[データベース接続](/02-Installation/03-db-connection-setting.md) を参照。

| DB | ドライバークラス | URL 形式 |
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

MySQL(`com.mysql.jdbc.Driver`)、Oracle(`oracle.jdbc.driver.OracleDriver`、SID 形式の URL)、SQL Server 2000 用の古いドライバークラスも一覧にあります。

## DB ごとの注意点

- **SQL Server**: スキーマ(`dbo` など)を選んでオブジェクトを表示します。シーケンスは SQL Server 2012 以降で表示されます。
- **SQLite**: スキーマがないため `main` をスキーマとして使います。関数・プロシージャ・シーケンスは SQLite にありません。ドライバーは `sqlite-jdbc` の jar と `slf4j-api` の jar を一緒にアップロードします。
- **Firebird**: スキーマがありません(Firebird 5 まで)。シーケンスは現在値ではなく開始値を表示します。
- **ClickHouse**: テーブルとビューだけです。トランザクションがないため、テーブルデータの編集は使えません。ドライバーは `clickhouse-jdbc-*-all` の jar と `slf4j-api` の jar を一緒にアップロードします。
- **Derby**: 関数・プロシージャの引数は DDL にだけ表示されます。
- **Altibase**: Altibase A+ Edition 7.3 で確認しました。
- **その他**: テーブルとビューを JDBC 標準のメタ情報で読みます。ドライバークラスと URL は自分で入力します。

## テーブルデータの編集

テーブルを右クリックして **データ修正** を選ぶと、グリッドで行を変更・追加・削除できます。ClickHouse を除く上のすべての DB で使えます。行は DB の行識別子(Oracle・Tibero の `ROWID`、PostgreSQL の `ctid`、H2 の `_ROWID_`)、主キー、比較できるすべての列の順で特定します。変更は 1 つのトランザクションで反映し、1 行でも失敗するとすべて元に戻します。

## 確認したバージョン

最近追加した DB は次のバージョンで確認しました。 DB2 12.1、Derby 10.17、HSQLDB 2.7.4、SQLite 3.55、Firebird 5.0、ClickHouse 26.8、Altibase 7.3。

SQLite、Firebird、ClickHouse、Altibase と、DB2・Derby・HSQLDB の全オブジェクト対応は VarSQL 2.4.0 以降に含まれます。
