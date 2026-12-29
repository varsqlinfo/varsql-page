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

## Download {#download}

Get VarSQL from [Releases](https://github.com/varsqlinfo/varsql/releases/latest). The files with `-jre` include a Java runtime, so Java does not have to be installed. Pick the one for your system.

| System | File | Java |
| --- | --- | --- |
| Windows (x64) | `varsql-<version>-windows-x64-jre.zip` | Included |
| Linux (x64) | `varsql-<version>-linux-x64-jre.tar.gz` | Included |
| Linux (ARM64) | `varsql-<version>-linux-aarch64-jre.tar.gz` | Included |
| macOS (Apple silicon) | `varsql-<version>-macos-aarch64-jre.tar.gz` | Included |
| macOS (Intel) | `varsql-<version>-macos-x64-jre.tar.gz` | Included |
| Any system (ZIP without Java) | `varsql-<version>.zip` | Java 21 or later must be installed |
| Any system (WAR, also for Tomcat 10.1 or later) | `varsql-<version>.war` | Java 21 or later must be installed |

Unpack the file and run `bin\start.bat` (Windows) or `bin/start.sh` (Linux, macOS). The commands for each system are in [Install and start](/02-Installation/01-app-installation.md). There is also a [Docker image](/02-Installation/04-docker.md).

## Next steps

1. [Preparation](/02-Installation/00-app-preparation.md)
2. [Install and start](/02-Installation/01-app-installation.md) or [Run with Docker](/02-Installation/04-docker.md)
3. [First-time setup](/02-Installation/02-app-settings.md)
4. [Database connection](/02-Installation/03-db-connection-setting.md)
