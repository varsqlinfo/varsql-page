---
sidebar_position: 2
description: "Install and start VarSQL with the Tomcat bundle, with java -jar, or on your own Tomcat 10.1."
---

# Install and start

Each release on the [Releases](https://github.com/varsqlinfo/varsql/releases/latest) page has three files.

| File | Contents |
| --- | --- |
| `varsql-<version>-tomcat.zip` | Tomcat 10.1 + VarSQL. Unzip and run |
| `varsql-<version>.war` | WAR only, for an existing Tomcat or `java -jar` |
| `varsql-<version>.sha256` | Checksums of the two files above |

## Tomcat bundle

1. Download `varsql-<version>-tomcat.zip` and unzip it. A path without spaces is recommended.

   ```
   varsql-<version>/
   ├─ apache-tomcat/     Tomcat and VarSQL (webapps/varsql.war)
   ├─ varsql-home/       Install path (settings, internal DB, uploads). Filled on first run
   └─ README.txt
   ```

2. Make sure Java 21 or later is installed and `JAVA_HOME` is set.

3. Start it.

   ```bash
   # Windows
   apache-tomcat\bin\startup.bat

   # Linux
   apache-tomcat/bin/startup.sh
   ```

4. Open the address in a browser. The first time, you will see the [setup screen](./02-app-settings.md).

   ```
   http://127.0.0.1:8080/varsql/
   ```

5. To stop, run `apache-tomcat/bin/shutdown.bat` (Linux: `shutdown.sh`).

### Changing settings

- **Port**: change `Connector port` in `apache-tomcat/conf/server.xml`.
- **Install path**: to keep it elsewhere, set the `VARSQL_HOME` environment variable before starting Tomcat. The path must not contain spaces.

## WAR only

### Run with java -jar

The WAR is executable.

```bash
java -Dfile.encoding=UTF-8 -jar varsql-<version>.war --server.port=12345 --server.servlet.context-path=/varsql
```

- Address: `http://localhost:12345/varsql/app/`
- The default install path is `.varsql` in the user home. Change it with `-Dcom.varsql.resource.root=<path>`.

### Deploy to your own Tomcat

Copy the file into the `webapps` folder of Tomcat 10.1 or later as `varsql.war` and start Tomcat. It does not run on Tomcat 9 or earlier.

## Next

Continue with [First-time setup](./02-app-settings.md).
