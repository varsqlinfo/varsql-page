---
sidebar_position: 3
description: "The VarSQL setup screen: administrator account, site settings, meta database and example database."
---

# First-time setup

The first time you open VarSQL, the setup screen appears. It takes only a few inputs.

## 1. Start

Check the install path and choose the interface language.

## 2. Administrator account

Create the administrator account you will first log in with. The password must be at least 3 characters, contain both letters and digits, and differ from the ID.

## 3. Site settings

| Item | Description |
| --- | --- |
| Data path | Where uploaded files are stored. Defaults to the install path |
| Charset | `UTF-8` by default |
| File retention (days) | How long exported / imported files are kept |
| Meta DB | The database for VarSQL's own data (users, connections and so on). Embedded H2 by default |

### Using a meta DB other than H2

The default, embedded H2, needs no preparation. To use another database, prepare the following first.

- An empty database (schema) and an account that can create tables and sequences
- The JDBC driver jar on the server class path (`lib` for Tomcat), in place before the server starts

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

## 4. Example database

Choose whether to create an example database (`testdb`) so you can try SQL right away.

## 5. Review and install

Review what you entered and press **Install**. Use **Edit** to go back to a step.

## 6. Restart the server

When the installation finishes, restart the server and log in with the administrator account.

To use AI features, register an API key in [AI settings](../03-feature/admin/02-ai-settings.md) after logging in.
