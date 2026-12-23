---
sidebar_position: 1
description: "Fix VarSQL startup problems: JAVA_HOME, Java version, port conflicts and upgrading from 1.x."
---

# Startup problems

## JAVA_HOME / JRE_HOME error on startup

If you see the following message when starting the Tomcat bundle with `apache-tomcat/bin/startup.bat` (Linux: `startup.sh`), Java could not be found.

```
Neither the JAVA_HOME nor the JRE_HOME environment variable is defined
```

### Windows

Right-click This PC → Properties → Advanced system settings → Environment Variables → New

- Variable name: `JAVA_HOME`
- Variable value: the Java 21 install path, for example `C:\Java\jdk-21`

![Setting JAVA_HOME](./img/c7427437-5575-4a12-951e-28c9a5c7fda9.png)

Open a new command prompt and start again.

### Linux

```bash
export JAVA_HOME=/usr/lib/jvm/java-21-openjdk
```

### Use a different Java only for VarSQL

Set `JAVA_HOME` in `apache-tomcat/bin/setenv.bat` (Linux: `setenv.sh`) and only VarSQL will use that Java.

## It starts but the page does not open

- **Java version**: check that `java -version` reports 21 or later. 2.0 does not run on Java 17 or earlier.
- **Port conflict**: if another program uses port 8080, change `Connector port` in `apache-tomcat/conf/server.xml`.
- **Logs**: look for errors in the `apache-tomcat/logs` folder.

## It does not start after upgrading from 1.x

The embedded database file of 1.x cannot be opened by 2.0 directly. See [Upgrading](../02-Installation/05-upgrade.md#from-1x-to-20).
