---
sidebar_position: 1
description: "What you need before installing VarSQL: Java 21 and how to choose between the ready-to-run package, WAR and Docker."
---

# Preparation

## Java 21 or later

VarSQL 2.0 runs on Java 21 or later. With Docker you do not need to install Java yourself.

Check the version:

```bash
java -version
```

You do not have to change the system Java. If the `java` on your `PATH` is older, write the folder of a Java 21 installation in `bin/env.bat` (Linux: `bin/env.sh`) and only VarSQL uses it. See [Install and start](/02-Installation/01-app-installation.md#java-path).

## Choose how to run it

| Method | You need | Guide |
| --- | --- | --- |
| Ready-to-run package (recommended) | Java 21 | [Install and start](/02-Installation/01-app-installation.md) |
| WAR only | Java 21, optionally Tomcat 10.1 or later | [Install and start](/02-Installation/01-app-installation.md#war-only) |
| Docker | Docker | [Run with Docker](/02-Installation/04-docker.md) |

The ready-to-run package does not need Tomcat. The web server is inside `varsql.war`.

## Storage

Settings, the internal database, uploaded and exported files and logs all go under a single **install path** (`varsql-home`). Keeping this folder when you upgrade keeps your data, so put it somewhere that will not be deleted and back it up regularly.
