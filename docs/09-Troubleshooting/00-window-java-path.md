---
sidebar_position: 1
description: "Fix VarSQL startup problems: Java not found, Java version, port conflicts, logs and upgrading from 1.x."
---

# Startup problems

## "Java was not found" or "Java 21 or later is required"

`bin\start.bat` (Linux: `bin/start.sh`) checks Java before starting and stops with one of these messages.

```
[VarSQL] Java was not found (PATH: java).
[VarSQL] Java 21 or later is required, but this is Java 17.0.9 (PATH: java).
```

The simplest fix is the package that includes Java: download the `-jre` file for your system from Releases. See [Install and start](/02-Installation/01-app-installation.md). To use your own Java instead:

Install Java 21 or later and write its folder in the settings file. Only VarSQL uses it, so the system Java stays as it is.

```bat
rem Windows: bin\env.bat
set "VARSQL_JAVA_HOME=C:\Java\jdk-21"
```

```bash
# Linux / macOS: bin/env.sh
VARSQL_JAVA_HOME="/usr/lib/jvm/java-21-openjdk"
```

- Write the JDK folder itself, not its `bin` folder.
- The text in parentheses in the message shows where the Java came from: `VARSQL_JAVA_HOME in bin\env.bat`, `JAVA_HOME` or `PATH`. If it says `VARSQL_JAVA_HOME`, the folder you wrote is wrong.
- `bundled jre` means the Java in the `jre` folder of the package.

### Using the JAVA_HOME environment variable instead

When `VARSQL_JAVA_HOME` is empty, the `JAVA_HOME` environment variable is used. On Windows: right-click This PC → Properties → Advanced system settings → Environment Variables → New.

- Variable name: `JAVA_HOME`
- Variable value: the Java 21 install path, for example `C:\Java\jdk-21`

![Setting JAVA_HOME](./img/c7427437-5575-4a12-951e-28c9a5c7fda9.png)

Open a new command prompt after setting it and start again.

## It starts but the page does not open

- **Wait a minute**: startup takes about a minute. The address is printed when the script starts, but the page answers only after the server is ready.
- **Address**: `http://127.0.0.1:12345/varsql/`. The port is `VARSQL_PORT` in `bin/env.bat` (`bin/env.sh`).
- **Port conflict**: if another program uses the port, change `VARSQL_PORT` and start again.
- **Logs**: look for errors in `varsql-home/logs`. On Linux, the console output of a background start is in `varsql-home/logs/console.log`.

## "Permission denied" on Linux

Make the scripts executable once.

```bash
chmod +x bin/*.sh
```

## It does not start after a forced stop

Ending VarSQL with Task Manager, `taskkill /F` or `kill -9` can damage the internal database file. Always stop it with `bin\stop.bat` (Linux: `bin/stop.sh`), and restore `varsql-home` from a backup if the file is damaged.

## It does not start after upgrading from 1.x

The embedded database file of 1.x cannot be opened by 2.0 directly. See [Upgrading](/02-Installation/05-upgrade.md#from-1x).
