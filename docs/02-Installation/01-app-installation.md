---
sidebar_position: 2
description: "Install VarSQL step by step: unzip the package, set the Java path in env.bat / env.sh, run start.bat / start.sh and open the setup screen."
---

# Install and start

VarSQL comes as a ready-to-run package. You do not install Tomcat: the web server is inside `varsql.war`.

Each release on [Releases](https://github.com/varsqlinfo/varsql/releases/latest) has three files.

| File | Contents |
| --- | --- |
| `varsql-<version>.zip` | VarSQL and its start scripts. Unzip and run |
| `varsql-<version>.war` | WAR only, for `java -jar` or an existing Tomcat 10.1 or later |
| `varsql-<version>.sha256` | Checksums of the two files above |

## 1. Download and unzip

Download `varsql-<version>.zip` and unzip it wherever you like. A path without spaces is recommended.

```
varsql-<version>/
├─ app/
│  └─ varsql.war            VarSQL itself. JDBC driver jars also go in this folder
├─ bin/
│  ├─ env.bat, env.sh       Settings: Java path, install path, port, JVM options
│  ├─ start.bat, start.sh   Start
│  └─ stop.bat, stop.sh     Stop
├─ licenses/                Licenses of the bundled open source software
├─ README.txt
├─ LICENSE.txt              Apache License 2.0
└─ THIRD-PARTY-LICENSES.txt
```

The `varsql-home` folder (the install path) is created next to `bin` the first time you start VarSQL.

## 2. Start

Run the start script in the `bin` folder.

```bash
# Windows
bin\start.bat

# Linux / macOS
bin/start.sh
```

When Java is found, the script prints the Java it uses, the install path and the address. The server is ready about a minute later.

```
[VarSQL] java    : C:\Java\jdk-21\bin\java.exe (21.0.2)
[VarSQL] home    : C:\varsql\varsql-<version>\varsql-home
[VarSQL] address : http://127.0.0.1:12345/varsql/
```

- **Windows**: VarSQL runs in that window. Keep it open. Closing it with `Ctrl+C` stops VarSQL.
- **Linux / macOS**: `bin/start.sh` starts VarSQL in the background and returns. Use `bin/start.sh run` to run it in the terminal instead (stop with `Ctrl+C`).
- If Linux says `Permission denied`, make the scripts executable once: `chmod +x bin/*.sh`

## 3. If Java is not found: set the Java path {#java-path}

The start script checks the Java version before starting. If Java is missing or older than 21, it stops with one of these messages.

```
[VarSQL] Java was not found (PATH: java).
[VarSQL] Install Java 21 or later, then open bin\env.bat and set its folder:
[VarSQL]     set "VARSQL_JAVA_HOME=C:\path\to\jdk-21"
```

```
[VarSQL] Java 21 or later is required, but this is Java 17.0.9 (PATH: java).
```

Install Java 21 or later, open the settings file in a text editor and write the folder where Java is installed. Write the JDK folder itself, not its `bin` folder.

**Windows — `bin\env.bat`**

```bat
rem Java 21 or later is required.
rem If the "java" on PATH is older (or missing), set the JDK/JRE folder here.
set "VARSQL_JAVA_HOME=C:\Java\jdk-21"
```

**Linux / macOS — `bin/env.sh`**

```bash
# Java 21 or later is required.
# If the "java" on PATH is older (or missing), set the JDK/JRE folder here.
VARSQL_JAVA_HOME="/usr/lib/jvm/java-21-openjdk"
```

Save the file and run the start script again. Java is looked up in this order: `VARSQL_JAVA_HOME`, then the `JAVA_HOME` environment variable, then `java` on `PATH`. If `VARSQL_JAVA_HOME` is empty and your system Java is already 21 or later, there is nothing to set.

## 4. Other settings

The same file holds the other settings. Change them before starting.

| Name | Default | Description |
| --- | --- | --- |
| `VARSQL_JAVA_HOME` | empty | Folder of a Java 21 or later installation |
| `VARSQL_HOME` | empty | Install path (settings, internal DB, uploaded files, logs). Empty means the `varsql-home` folder of the package |
| `VARSQL_PORT` | `12345` | HTTP port. Change it when another program uses the port |
| `VARSQL_JAVA_OPTS` | `-Xms512m -Xmx2g` | JVM options such as memory |

```bat
rem bin\env.bat
set "VARSQL_HOME=D:\varsql-data"
set "VARSQL_PORT=18080"
```

The context path (`/varsql`) cannot be changed.

## 5. Open it in a browser

```
http://127.0.0.1:12345/varsql/
```

If you changed `VARSQL_PORT`, use that port. The first time, the [setup screen](/02-Installation/02-app-settings.md) appears.

## 6. Stop

```bash
# Windows
bin\stop.bat

# Linux / macOS
bin/stop.sh
```

The stop script lets VarSQL write its internal database to disk and then ends it.

```
[VarSQL] stopped.
```

:::caution
Do not end VarSQL with Task Manager, `taskkill /F` or `kill -9`. A forced stop can damage the internal database file.
:::

## WAR only {#war-only}

### Run with java -jar

The WAR file can be run as it is.

```bash
java -Dfile.encoding=UTF-8 -jar varsql-<version>.war --server.port=12345 --server.servlet.context-path=/varsql
```

- Open `http://localhost:12345/varsql/`
- The default install path is `.varsql` in your home folder. Change it with `-Dcom.varsql.resource.root=path`.

### Deploy to your own Tomcat

Copy the file into the `webapps` folder of Tomcat 10.1 or later as `varsql.war` and start Tomcat. It does not run on Tomcat 9 or earlier.

## Next

Continue with [First-time setup](/02-Installation/02-app-settings.md).
