---
sidebar_position: 2
description: "VarSQL 安装步骤：解压发行包，在 env.bat / env.sh 中设置 Java 路径，运行 start.bat / start.sh，然后打开安装页面。"
---

# 安装与启动

VarSQL 以解压即可运行的发行包形式提供。无需另外安装 Tomcat，Web 服务器已包含在 `varsql.war` 中。

[Releases](https://github.com/varsqlinfo/varsql/releases/latest) 中每个版本有三个文件。

| 文件 | 内容 |
| --- | --- |
| `varsql-<版本>.zip` | VarSQL 和启动脚本。解压后即可运行 |
| `varsql-<版本>.war` | 仅 WAR。用 `java -jar` 运行，或部署到已有的 Tomcat 10.1 或更高版本 |
| `varsql-<版本>.sha256` | 以上两个文件的校验和 |

## 1. 下载并解压

下载 `varsql-<版本>.zip`，解压到任意位置。建议使用不含空格的路径。

```
varsql-<版本>/
├─ app/
│  └─ varsql.war            VarSQL 本体。JDBC 驱动 jar 也放在这个文件夹
├─ bin/
│  ├─ env.bat, env.sh       设置：Java 路径、安装路径、端口、JVM 选项
│  ├─ start.bat, start.sh   启动
│  └─ stop.bat, stop.sh     停止
├─ licenses/                所含开源软件的许可证
├─ README.txt
├─ LICENSE.txt              Apache License 2.0
└─ THIRD-PARTY-LICENSES.txt
```

安装路径 `varsql-home` 文件夹会在第一次启动时创建在 `bin` 旁边。

## 2. 启动

运行 `bin` 文件夹中的启动脚本。

```bash
# Windows
bin\start.bat

# Linux / macOS
bin/start.sh
```

找到 Java 后，脚本会显示所用的 Java、安装路径和访问地址。大约一分钟后服务器就绪。

```
[VarSQL] java    : C:\Java\jdk-21\bin\java.exe (21.0.2)
[VarSQL] home    : C:\varsql\varsql-<版本>\varsql-home
[VarSQL] address : http://127.0.0.1:12345/varsql/
```

- **Windows**：VarSQL 在该窗口中运行，请保持窗口打开。按 `Ctrl+C` 关闭会停止 VarSQL。
- **Linux / macOS**：`bin/start.sh` 在后台启动并立即返回。要在终端中直接运行，请使用 `bin/start.sh run`（按 `Ctrl+C` 停止）。
- 如果 Linux 提示 `Permission denied`，请先赋予一次执行权限：`chmod +x bin/*.sh`

## 3. 找不到 Java 时：设置 Java 路径 {#java-path}

启动脚本在启动前会检查 Java 版本。如果没有 Java 或版本低于 21，会显示如下信息并停止。

```
[VarSQL] Java was not found (PATH: java).
[VarSQL] Install Java 21 or later, then open bin\env.bat and set its folder:
[VarSQL]     set "VARSQL_JAVA_HOME=C:\path\to\jdk-21"
```

```
[VarSQL] Java 21 or later is required, but this is Java 17.0.9 (PATH: java).
```

安装 Java 21 或更高版本，然后用文本编辑器打开设置文件，写上 Java 的安装文件夹。请写 JDK 文件夹本身，而不是其中的 `bin` 文件夹。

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

保存后重新运行启动脚本。查找 Java 的顺序是：`VARSQL_JAVA_HOME` → 环境变量 `JAVA_HOME` → `PATH` 中的 `java`。如果系统的 Java 已经是 21 或更高版本，`VARSQL_JAVA_HOME` 可以留空。

## 4. 其他设置

其他设置也在同一个文件中，请在启动前修改。

| 名称 | 默认值 | 说明 |
| --- | --- | --- |
| `VARSQL_JAVA_HOME` | 空 | Java 21 或更高版本的安装文件夹 |
| `VARSQL_HOME` | 空 | 安装路径（设置、内部数据库、上传文件、日志）。留空则使用发行包中的 `varsql-home` 文件夹 |
| `VARSQL_PORT` | `12345` | HTTP 端口。被其他程序占用时请修改 |
| `VARSQL_JAVA_OPTS` | `-Xms512m -Xmx2g` | 内存等 JVM 选项 |

```bat
rem bin\env.bat
set "VARSQL_HOME=D:\varsql-data"
set "VARSQL_PORT=18080"
```

上下文路径（`/varsql`）不能更改。

## 5. 在浏览器中打开

```
http://127.0.0.1:12345/varsql/
```

如果修改了 `VARSQL_PORT`，请使用该端口。第一次打开时会显示[安装页面](/02-Installation/02-app-settings.md)。

## 6. 停止

```bash
# Windows
bin\stop.bat

# Linux / macOS
bin/stop.sh
```

停止脚本会让 VarSQL 先把内部数据库写入磁盘，然后再结束。

```
[VarSQL] stopped.
```

:::caution
请不要用任务管理器、`taskkill /F` 或 `kill -9` 结束 VarSQL。强制结束可能损坏内部数据库文件。
:::

## 仅使用 WAR {#war-only}

### 用 java -jar 运行

WAR 文件可以直接运行。

```bash
java -Dfile.encoding=UTF-8 -jar varsql-<版本>.war --server.port=12345 --server.servlet.context-path=/varsql
```

- 访问 `http://localhost:12345/varsql/`
- 默认安装路径是用户主目录下的 `.varsql`。可用 `-Dcom.varsql.resource.root=路径` 修改。

### 部署到已有的 Tomcat

把文件以 `varsql.war` 的名称放入 Tomcat 10.1 或更高版本的 `webapps` 文件夹，然后启动 Tomcat。不支持 Tomcat 9 及更早版本。

## 下一步

继续阅读[首次设置](/02-Installation/02-app-settings.md)。
