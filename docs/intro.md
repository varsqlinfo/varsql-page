---
sidebar_position: 1
description: "VarSQL is an open source web SQL tool. Supported databases, browsers, languages and what is new in 2.0."
---

# Introduction

VarSQL is a SQL tool you use in a browser. Developers and DBAs can work with databases from anywhere without installing a client, and produce repetitive deliverables such as table specifications and code with a few clicks. Connections and permissions are managed on the server, so database accounts never have to be handed out to users.

![SQL workspace](/img/screens/workspace-light.png)

## What is new in 2.0

- A new user interface (React) with light and dark themes.
- [AI SQL assistant](/03-feature/user/11-ai-sql-assistant.md): write, modify and fix SQL in plain words.
- [ERD](/03-feature/user/12-erd.md): view a schema as a diagram, edit and save it, and compare versions.
- [Execution plan](/03-feature/user/13-execution-plan.md): tree, table and raw views with full table scan warnings.
- The server now runs on Java 21, Spring Boot 3 and Tomcat 10.1. See [upgrading from 1.x](/02-Installation/05-upgrade.md).

## Supported databases

- H2
- MySQL
- MariaDB
- Oracle
- SQL Server
- PostgreSQL
- CUBRID
- Tibero
- DB2
- Sybase ASE
- Derby
- HSQLDB
- SQLite
- Firebird
- ClickHouse
- Altibase

Object types, execution plans and other features differ by database. See [Supported databases](/01-supported-databases.md).

JDBC drivers are registered in the administrator screen. See [Database connection](/02-Installation/03-db-connection-setting.md).

## Supported browsers

- Chrome
- Edge
- Firefox
- Opera

## Languages

The interface is available in Korean, English, Japanese and Chinese. Change it on the login screen or in preferences.

## Next steps

1. [Preparation](/02-Installation/00-app-preparation.md)
2. [Install and start](/02-Installation/01-app-installation.md) or [Run with Docker](/02-Installation/04-docker.md)
3. [First-time setup](/02-Installation/02-app-settings.md)
4. [Database connection](/02-Installation/03-db-connection-setting.md)
