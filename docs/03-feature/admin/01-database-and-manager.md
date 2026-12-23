---
sidebar_position: 1
description: "Manage database connections, connection pools, JDBC drivers and managers in VarSQL."
---

# Databases and managers

The Admin screen manages database connections and the system.

## Databases

Register and edit database connections. See [Database connection](../../02-Installation/03-db-connection-setting.md) for how to register one.

![Databases](/img/screens/databases.png)

For each database in the list you can:

- **Test connection**
- **View** the password
- **Reset pool**: recreate the connection pool
- **Close pool**: close the connection pool
- **Copy**: create a new connection from an existing one

## JDBC providers

Register the JDBC drivers used to connect. Upload driver jars to use several versions side by side.

## Managers

- **Manager permissions**: make a user a manager, or revoke it.
- **Databases & managers**: assign managers to each database. A manager handles user access, logs and backups only for their databases.

## Error log and environment

- **Error log**: errors raised on the server.
- **Environment**: application settings and system information.
