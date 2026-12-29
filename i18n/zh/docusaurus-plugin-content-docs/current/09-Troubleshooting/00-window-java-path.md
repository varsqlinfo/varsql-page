---
sidebar_position: 1
description: "解决 VarSQL 启动问题：找不到 Java、Java 版本、端口冲突、日志以及从 1.x 升级。"
---

# 启动问题

## “Java was not found” 或 “Java 21 or later is required”

`bin\start.bat`（Linux：`bin/start.sh`）在启动前会检查 Java，有问题时显示以下信息并停止。

```
[VarSQL] Java was not found (PATH: java).
[VarSQL] Java 21 or later is required, but this is Java 17.0.9 (PATH: java).
```

最简单的办法是使用包含 Java 的发行包：从 Releases 下载适合你系统的 `-jre` 文件。请参阅[安装与启动](/02-Installation/01-app-installation.md)。如果要使用自己安装的 Java：

安装 Java 21 或更高版本，并在设置文件中写上它的文件夹。只有 VarSQL 使用该 Java，系统的 Java 可以保持不变。

```bat
rem Windows: bin\env.bat
set "VARSQL_JAVA_HOME=C:\Java\jdk-21"
```

```bash
# Linux / macOS: bin/env.sh
VARSQL_JAVA_HOME="/usr/lib/jvm/java-21-openjdk"
```

- 请写 JDK 文件夹本身，而不是其中的 `bin` 文件夹。
- 信息中括号里的内容表示该 Java 的来源：`VARSQL_JAVA_HOME in bin\env.bat`、`JAVA_HOME` 或 `PATH`。如果显示 `VARSQL_JAVA_HOME`，说明写的文件夹不正确。
- `bundled jre` 表示发行包 `jre` 文件夹中的 Java。

### 改用环境变量 JAVA_HOME

`VARSQL_JAVA_HOME` 为空时，会使用环境变量 `JAVA_HOME`。在 Windows 上：右键点击“此电脑” → 属性 → 高级系统设置 → 环境变量 → 新建。

- 变量名：`JAVA_HOME`
- 变量值：Java 21 的安装路径，例如 `C:\Java\jdk-21`

设置后请重新打开命令提示符，再次启动。

## 能启动但页面打不开

- **等待一分钟**：启动大约需要一分钟。地址在脚本开始时就会显示，但页面要等服务器就绪后才能打开。
- **地址**：`http://127.0.0.1:12345/varsql/`。端口是 `bin/env.bat`（`bin/env.sh`）中的 `VARSQL_PORT`。
- **端口冲突**：如果其他程序占用了该端口，请修改 `VARSQL_PORT` 后重新启动。
- **日志**：在 `varsql-home/logs` 中查看错误。在 Linux 上后台启动时，控制台输出保存在 `varsql-home/logs/console.log` 中。

## Linux 上出现 “Permission denied”

赋予一次执行权限即可。

```bash
chmod +x bin/*.sh
```

## 强制结束后无法启动

用任务管理器、`taskkill /F` 或 `kill -9` 结束 VarSQL 可能损坏内部数据库文件。请始终用 `bin\stop.bat`（Linux：`bin/stop.sh`）停止；如果文件已损坏，请用备份的 `varsql-home` 恢复。

## 从 1.x 升级后无法启动

1.x 的内置数据库文件无法直接在 2.0 中打开。请参阅[升级](/02-Installation/05-upgrade.md#from-1x)。
