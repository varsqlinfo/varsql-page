---
sidebar_position: 2
description: "Install VarSQL step by step: unzip the package, set the Java path in env.bat / env.sh, run start.bat / start.sh and open the setup screen."
---

# Install and start

VarSQL comes as a ready-to-run package. You do not install Tomcat: the web server is inside `varsql.war`.

Each release on [Releases](https://github.com/varsqlinfo/varsql/releases/latest) has these files.

| File | Contents |
| --- | --- |
| `varsql-<version>-<platform>-jre.zip` / `.tar.gz` | VarSQL, its start scripts and a Java runtime (Eclipse Temurin 21 JRE) in the `jre` folder. **Java does not have to be installed.** One file per system |
| `varsql-<version>.zip` | VarSQL and its start scripts, without Java. For systems that already have Java 21 or later |
| `varsql-<version>.war` | WAR only, for `java -jar` or an existing Tomcat 10.1 or later. Needs Java 21 or later |
| `varsql-<version>.sha256` | SHA-256 checksums of all the files above |

## 1. Download and unzip

If the system has no Java, or an older one, take the file with `-jre` for your system. If Java 21 or later is already installed, the smaller `varsql-<version>.zip` works on every system.

| System | File |
| --- | --- |
| Windows (x64) | `varsql-<version>-windows-x64-jre.zip` |
| Linux (x64) | `varsql-<version>-linux-x64-jre.tar.gz` |
| Linux (ARM64) | `varsql-<version>-linux-aarch64-jre.tar.gz` |
| macOS (Apple silicon) | `varsql-<version>-macos-aarch64-jre.tar.gz` |
| macOS (Intel) | `varsql-<version>-macos-x64-jre.tar.gz` |
| Any system with Java 21 or later | `varsql-<version>.zip` |

Unpack it wherever you like. A path without spaces is recommended. Every file unpacks into a `varsql-<version>` folder. In the commands below, replace `<version>` with the release number, for example `2.8.0`.

**Windows**

Download the file from Releases and unzip it (right-click → Extract All), or use the command prompt:

```bat
curl.exe -LO https://github.com/varsqlinfo/varsql/releases/download/v<version>/varsql-<version>-windows-x64-jre.zip
tar -xf varsql-<version>-windows-x64-jre.zip
```

**Linux**

On ARM64 use `linux-aarch64` in place of `linux-x64`. `uname -m` shows which one you have (`x86_64` or `aarch64`).

```bash
curl -LO https://github.com/varsqlinfo/varsql/releases/download/v<version>/varsql-<version>-linux-x64-jre.tar.gz
tar xzf varsql-<version>-linux-x64-jre.tar.gz
```

**macOS**

On an Intel Mac use `macos-x64` in place of `macos-aarch64`. `uname -m` shows which one you have (`arm64` or `x86_64`).

```bash
curl -LO https://github.com/varsqlinfo/varsql/releases/download/v<version>/varsql-<version>-macos-aarch64-jre.tar.gz
tar xzf varsql-<version>-macos-aarch64-jre.tar.gz
```

If you downloaded the file with a browser and macOS refuses to run the Java inside it, remove the download mark once: `xattr -dr com.apple.quarantine varsql-<version>`

**Without Java (`varsql-<version>.zip`)**: the same on every system. Unzip it and make sure Java 21 or later is installed (see [step 3](#java-path)).

To check a download, compare its SHA-256 with the line for that file in `varsql-<version>.sha256`.

```bash
# Windows
certutil -hashfile varsql-<version>-windows-x64-jre.zip SHA256

# Linux
sha256sum varsql-<version>-linux-x64-jre.tar.gz

# macOS
shasum -a 256 varsql-<version>-macos-aarch64-jre.tar.gz
```

```
varsql-<version>/
├─ app/
│  └─ varsql.war            VarSQL itself. JDBC driver jars also go in this folder
├─ bin/
│  ├─ env.bat, env.sh       Settings: Java path, install path, port, JVM options
│  ├─ start.bat, start.sh   Start
│  └─ stop.bat, stop.sh     Stop
├─ jre/                     Java runtime (only in the files with -jre)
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
[VarSQL] Install Java 21 or later (or use the VarSQL package that includes a JRE), then open bin\env.bat and set its folder:
[VarSQL]     set "VARSQL_JAVA_HOME=C:\path\to\jdk-21"
```

```
[VarSQL] Java 21 or later is required, but this is Java 17.0.9 (PATH: java).
```

There are two ways to fix it.

- **Use the package that includes Java**: download the `-jre` file for your system (step 1). Nothing has to be installed.
- **Install Java 21 or later**:

```bash
# Windows
winget install EclipseAdoptium.Temurin.21.JRE

# Ubuntu / Debian
sudo apt install openjdk-21-jre-headless

# RHEL / Rocky Linux / Fedora
sudo dnf install java-21-openjdk-headless

# macOS (Homebrew)
brew install --cask temurin@21
```

You can also download an installer from [Adoptium](https://adoptium.net/temurin/releases/?version=21).

If the Java you installed is not the `java` on `PATH`, open the settings file in a text editor and write the folder where Java is installed. Write the JDK folder itself, not its `bin` folder.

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

Save the file and run the start script again. Java is looked up in this order: `VARSQL_JAVA_HOME`, then the `jre` folder of the package (files with `-jre`), then the `JAVA_HOME` environment variable, then `java` on `PATH`. If `VARSQL_JAVA_HOME` is empty and one of the others is Java 21 or later, there is nothing to set.

## 4. Other settings

The same file holds the other settings. Change them before starting.

| Name | Default | Description |
| --- | --- | --- |
| `VARSQL_JAVA_HOME` | empty | Folder of a Java 21 or later installation. Empty: the `jre` folder of the package, then `JAVA_HOME`, then `java` on `PATH` |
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

## The bundled Java runtime {#bundled-jre}

The files with `-jre` carry an unmodified Eclipse Temurin 21 JRE in the `jre` folder. Only VarSQL uses it: nothing is installed on the system and `PATH` is not changed.

- **Another Java**: write its folder in `VARSQL_JAVA_HOME`, or delete the `jre` folder.
- **Java security updates**: replace the `jre` folder with the one from a newer VarSQL package, or set `VARSQL_JAVA_HOME` to a Java that you keep up to date.
- **License**: the runtime is a separate program under the GNU GPL v2 with the Classpath Exception. See `licenses/JRE-NOTICE.txt` and the `legal` folder of the runtime.

## WAR only {#war-only}

### Run with java -jar

The WAR file can be run as it is.

```bash
java -Dfile.encoding=UTF-8 -jar varsql-<version>.war --server.port=12345 --server.servlet.context-path=/varsql
```

The WAR file has no Java inside, so Java 21 or later must be installed ([commands for each system](#java-path)). To run it without installing Java, use the Java of a `-jre` package in place of `java`: `varsql-<version>/jre/bin/java` (Windows: `jre\bin\java.exe`, macOS: `jre/Contents/Home/bin/java`).

- Open `http://localhost:12345/varsql/`
- The default install path is `.varsql` in your home folder. Change it with `-Dcom.varsql.resource.root=path`.

### Deploy to your own Tomcat

Copy the file into the `webapps` folder of Tomcat 10.1 or later as `varsql.war` and start Tomcat. It does not run on Tomcat 9 or earlier.

## Next

Continue with [First-time setup](/02-Installation/02-app-settings.md).
