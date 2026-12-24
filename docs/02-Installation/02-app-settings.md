---
sidebar_position: 3
description: "The VarSQL setup screen step by step: language, administrator account, site settings, meta database and JDBC driver upload, sample database, install and restart."
---

# First-time setup

The first time you open `http://127.0.0.1:12345/varsql/`, the setup screen appears. It has four steps and takes only a few inputs.

## 1. Start

Check the install path and choose the interface language (Korean, English, Japanese or Chinese), then press **Start installation**. The install path is the `varsql-home` folder, or the folder you wrote in `VARSQL_HOME`.

![Setup start](/img/screens/setup/en/1-start.png)

## 2. Administrator account

Create the administrator account you will first log in with.

- **ID**, **Name**, **Email**
- **Password**: at least 3 characters, with both letters and digits, and different from the ID

![Administrator account](/img/screens/setup/en/2-account.png)

## 3. Site settings

| Item | Description |
| --- | --- |
| Data path | Where uploaded files are stored. Defaults to the install path |
| Charset | `UTF-8` by default |
| File retention (days) | How long exported / imported files are kept |
| Meta DB type | The database for VarSQL's own data (users, connections and so on). Embedded H2 by default |

![Site settings](/img/screens/setup/en/3-site.png)

With the default, embedded H2 (shown as **H2 (내장)** in the list), there is nothing else to prepare. Press **Next**.

### Using a meta DB other than H2

You can keep VarSQL's own data in MySQL, MariaDB, Oracle, SQL Server, PostgreSQL, CUBRID or Tibero. Prepare an empty database (schema) and an account that can create tables and sequences.

1. Choose the database in **Meta DB type**. A type shown with **(no driver)** means the server does not have its JDBC driver yet.
2. Choose the driver jar file and press **Upload driver**. You can continue without restarting the server. The file is saved in `varsql-home/jdbcDriver/meta`.
3. Enter the JDBC URL, the DB user and the password.

![Meta DB and JDBC driver upload](/img/screens/setup/en/3-metadb.png)

To add the driver yourself, put the jar in the `app` folder of the package (next to `varsql.war`) and restart VarSQL. On your own Tomcat, put it in the Tomcat `lib` folder.

| Type | JDBC URL example |
| --- | --- |
| MySQL | `jdbc:mysql://localhost:3306/varsql` |
| MariaDB | `jdbc:mariadb://localhost:3306/varsql` |
| Oracle | `jdbc:oracle:thin:@localhost:1521/ORCLPDB1` |
| SQL Server | `jdbc:sqlserver://localhost:1433;databaseName=varsql;encrypt=false` |
| PostgreSQL | `jdbc:postgresql://localhost:5432/varsql` |
| CUBRID | `jdbc:cubrid:localhost:33000:varsql:::?charset=UTF-8` |
| Tibero | `jdbc:tibero:thin:@localhost:8629:tibero` |

:::caution
Meta databases other than H2 have not been fully verified on real servers yet. Try a test installation before using one in production.
:::

## 4. Sample database

Choose whether to create a sample database (`testdb`) so you can try SQL right away.

![Sample database](/img/screens/setup/en/4-example.png)

## 5. Review and install

Review what you entered and press **Install**. Use **Edit** to go back to a step. The installation takes one or two minutes and shows its progress step by step.

![Review installation](/img/screens/setup/en/5-confirm.png)

## 6. Restart the server

When the installation finishes, restart VarSQL so that it runs with the new settings.

```bash
# Windows
bin\stop.bat
bin\start.bat

# Linux / macOS
bin/stop.sh
bin/start.sh
```

Wait about a minute, then press **Check restart** on the setup screen, or open `http://127.0.0.1:12345/varsql/` again. The login page appears. Log in with the administrator account.

## 7. After logging in

- **Open a database**: right after logging in, no database is open. Choose `testdb` in **Select database** at the top. The workspace opens and you can run SQL right away.
- **More databases and users**: an administrator registers databases in [Database and managers](../03-feature/admin/01-database-and-manager.md), and a manager approves users in [User management](../03-feature/manager/02-user-management.md).
- **AI features**: register an API key in [AI settings](../03-feature/admin/02-ai-settings.md).
