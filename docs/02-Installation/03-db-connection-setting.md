---
sidebar_position: 4
description: "Register a JDBC driver and a database connection in VarSQL, then give users access."
---

# Database connection

Register the databases your users will work with. Log in as the administrator, click your name at the top right and go to the **Admin** screen.

## 1. Register a JDBC driver

In **JDBC providers**, register the JDBC driver of the database you want to connect to. Upload the driver jar and save.

## 2. Register a connection

In **Databases**, press **New** and enter the connection details.

![Databases](/img/screens/databases.png)

| Item | Description |
| --- | --- |
| Name | The database name shown in the interface |
| JDBC provider | The driver registered in step 1 |
| DB version | The version of the database |
| JDBC URL | Enter it manually, or turn manual entry off to build it from server address / port / DB name |
| DB user / password | The account to connect with. The password is stored encrypted |
| Default schema | The schema shown first |

Check with **Test connection**, then **Save**. From the list you can reset or close the connection pool of each database.

## 3. Give users access

1. Users sign up from the **Sign up** link on the login screen.
2. In the Manager screen, approve them in **Users**.
3. In the Manager screen, create a group in **DB groups** and add databases and users to it.

To assign a manager to each database, use **Manager permissions** and **Databases & managers** in the Admin screen. See [Users and DB groups](../03-feature/manager/02-user-management.md) for details.
