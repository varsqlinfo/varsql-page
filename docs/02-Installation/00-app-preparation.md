---
sidebar_position: 1
description: "What you need before installing VarSQL: Java 21 and how to choose between the Tomcat bundle, WAR and Docker."
---

# Preparation

## Java 21 or later

VarSQL 2.0 runs on Java 21 or later. If you run it with Docker, you do not need to install Java.

Check the version

```bash
java -version
```

The Tomcat bundle finds Java through the `JAVA_HOME` environment variable. See [Startup problems](../09-Troubleshooting/00-window-java-path.md) for how to set it.

## Choose how to run it

| Option | You need | Guide |
| --- | --- | --- |
| Tomcat bundle | Java 21 | [Install and start](./01-app-installation.md) |
| WAR only | Java 21, optionally Tomcat 10.1 or later | [Install and start](./01-app-installation.md#war-only) |
| Docker | Docker | [Run with Docker](./04-docker.md) |

## Storage

Settings, the internal database and uploaded / exported files are all kept in one **install path**. Your data survives an upgrade as long as this folder stays in place, so keep it somewhere safe and back it up regularly.
