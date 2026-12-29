---
sidebar_position: 2
description: "VarSQL 安装步骤：解压发行包，在 env.bat / env.sh 中设置 Java 路径，运行 start.bat / start.sh，然后打开安装页面。"
---

# 安装与启动

VarSQL 以解压即可运行的发行包形式提供。无需另外安装 Tomcat，Web 服务器已包含在 `varsql.war` 中。

[Releases](https://github.com/varsqlinfo/varsql/releases/latest) 中每个版本有以下文件。

| 文件 | 内容 |
| --- | --- |
| `varsql-<版本>-<platform>-jre.zip` / `.tar.gz` | VarSQL、启动脚本，以及放在 `jre` 文件夹中的 Java 运行时（Eclipse Temurin 21 JRE）。**无需安装 Java。** 每种系统一个文件 |
| `varsql-<版本>.zip` | VarSQL 和启动脚本，不含 Java。适用于已安装 Java 21 或更高版本的系统 |
| `varsql-<版本>.war` | 仅 WAR。用 `java -jar` 运行，或部署到已有的 Tomcat 10.1 或更高版本。需要 Java 21 或更高版本 |
| `varsql-<版本>.sha256` | 以上所有文件的 SHA-256 校验和 |

## 1. 下载并解压

如果系统没有 Java 或版本较低，请下载适合你系统的 `-jre` 文件。如果已安装 Java 21 或更高版本，体积较小的 `varsql-<版本>.zip` 可用于任何系统。

| 系统 | 文件 |
| --- | --- |
| Windows (x64) | `varsql-<版本>-windows-x64-jre.zip` |
| Linux (x64) | `varsql-<版本>-linux-x64-jre.tar.gz` |
| Linux (ARM64) | `varsql-<版本>-linux-aarch64-jre.tar.gz` |
| macOS（Apple 芯片） | `varsql-<版本>-macos-aarch64-jre.tar.gz` |
| macOS (Intel) | `varsql-<版本>-macos-x64-jre.tar.gz` |
| 已安装 Java 21 或更高版本的任何系统 | `varsql-<版本>.zip` |

解压到任意位置。建议使用不含空格的路径。每个文件都会解压为 `varsql-<版本>` 文件夹。请把下面命令中的 `<版本>` 换成版本号，例如 `2.8.0`。

**Windows**

从 Releases 下载文件并解压（右键 → 全部解压缩），或在命令提示符中执行：

```bat
curl.exe -LO https://github.com/varsqlinfo/varsql/releases/download/v<版本>/varsql-<版本>-windows-x64-jre.zip
tar -xf varsql-<版本>-windows-x64-jre.zip
```

**Linux**

在 ARM64 上请把 `linux-x64` 换成 `linux-aarch64`。可用 `uname -m` 查看（`x86_64` 或 `aarch64`）。

```bash
curl -LO https://github.com/varsqlinfo/varsql/releases/download/v<版本>/varsql-<版本>-linux-x64-jre.tar.gz
tar xzf varsql-<版本>-linux-x64-jre.tar.gz
```

**macOS**

在 Intel Mac 上请把 `macos-aarch64` 换成 `macos-x64`。可用 `uname -m` 查看（`arm64` 或 `x86_64`）。

```bash
curl -LO https://github.com/varsqlinfo/varsql/releases/download/v<版本>/varsql-<版本>-macos-aarch64-jre.tar.gz
tar xzf varsql-<版本>-macos-aarch64-jre.tar.gz
```

如果文件是用浏览器下载的，而 macOS 拒绝运行其中的 Java，请去掉一次下载标记：`xattr -dr com.apple.quarantine varsql-<版本>`

**不含 Java 的发行包（`varsql-<版本>.zip`）**：在任何系统上都一样。解压后请确保已安装 Java 21 或更高版本（参见[第 3 步](#java-path)）。

要校验下载的文件，请把它的 SHA-256 值与 `varsql-<版本>.sha256` 中该文件的那一行比较。

```bash
# Windows
certutil -hashfile varsql-<版本>-windows-x64-jre.zip SHA256

# Linux
sha256sum varsql-<版本>-linux-x64-jre.tar.gz

# macOS
shasum -a 256 varsql-<版本>-macos-aarch64-jre.tar.gz
```

```
varsql-<版本>/
├─ app/
│  └─ varsql.war            VarSQL 本体。JDBC 驱动 jar 也放在这个文件夹
├─ bin/
│  ├─ env.bat, env.sh       设置：Java 路径、安装路径、端口、JVM 选项
│  ├─ start.bat, start.sh   启动
│  └─ stop.bat, stop.sh     停止
├─ jre/                     Java 运行时（仅 -jre 文件中有）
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
[VarSQL] Install Java 21 or later (or use the VarSQL package that includes a JRE), then open bin\env.bat and set its folder:
[VarSQL]     set "VARSQL_JAVA_HOME=C:\path\to\jdk-21"
```

```
[VarSQL] Java 21 or later is required, but this is Java 17.0.9 (PATH: java).
```

有两种解决办法。

- **使用包含 Java 的发行包**：下载适合你系统的 `-jre` 文件（第 1 步）。无需安装任何东西。
- **安装 Java 21 或更高版本**：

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

也可以从 [Adoptium](https://adoptium.net/temurin/releases/?version=21) 下载安装程序。

如果安装的 Java 不是 `PATH` 中的 `java`，请用文本编辑器打开设置文件，写上 Java 的安装文件夹。请写 JDK 文件夹本身，而不是其中的 `bin` 文件夹。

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

保存后重新运行启动脚本。查找 Java 的顺序是：`VARSQL_JAVA_HOME` → 发行包的 `jre` 文件夹（`-jre` 文件）→ 环境变量 `JAVA_HOME` → `PATH` 中的 `java`。即使 `VARSQL_JAVA_HOME` 为空，只要其余任意一个是 Java 21 或更高版本，就无需设置。

## 4. 其他设置

其他设置也在同一个文件中，请在启动前修改。

| 名称 | 默认值 | 说明 |
| --- | --- | --- |
| `VARSQL_JAVA_HOME` | 空 | Java 21 或更高版本的安装文件夹。留空则依次使用发行包的 `jre` 文件夹、`JAVA_HOME`、`PATH` 中的 `java` |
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

## 随包附带的 Java 运行时 {#bundled-jre}

`-jre` 文件的 `jre` 文件夹中是未经修改的 Eclipse Temurin 21 JRE。只有 VarSQL 使用它：不会在系统中安装任何东西，也不会修改 `PATH`。

- **使用其他 Java**：在 `VARSQL_JAVA_HOME` 中写上它的文件夹，或删除 `jre` 文件夹。
- **Java 安全更新**：用新版 VarSQL 发行包中的 `jre` 文件夹替换，或把 `VARSQL_JAVA_HOME` 指向你自行更新的 Java。
- **许可证**：运行时是独立于 VarSQL 的程序，遵循 GNU GPL v2 + Classpath Exception。请参阅 `licenses/JRE-NOTICE.txt` 和运行时的 `legal` 文件夹。

## 仅使用 WAR {#war-only}

### 用 java -jar 运行

WAR 文件可以直接运行。

```bash
java -Dfile.encoding=UTF-8 -jar varsql-<版本>.war --server.port=12345 --server.servlet.context-path=/varsql
```

WAR 文件不含 Java，因此必须已安装 Java 21 或更高版本（[各系统的安装命令](#java-path)）。如果不想安装 Java，可以用 `-jre` 发行包中的 Java 代替 `java`：`varsql-<版本>/jre/bin/java`（Windows：`jre\bin\java.exe`，macOS：`jre/Contents/Home/bin/java`）。

- 访问 `http://localhost:12345/varsql/`
- 默认安装路径是用户主目录下的 `.varsql`。可用 `-Dcom.varsql.resource.root=路径` 修改。

### 部署到已有的 Tomcat

把文件以 `varsql.war` 的名称放入 Tomcat 10.1 或更高版本的 `webapps` 文件夹，然后启动 Tomcat。不支持 Tomcat 9 及更早版本。

## 下一步

继续阅读[首次设置](/02-Installation/02-app-settings.md)。
