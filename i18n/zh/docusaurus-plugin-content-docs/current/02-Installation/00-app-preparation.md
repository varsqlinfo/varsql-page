---
sidebar_position: 1
description: "安装 VarSQL 前的准备：Java 21，以及在可直接运行的发行包、WAR 和 Docker 之间如何选择。"
---

# 准备

## Java 21 或更高版本

VarSQL 2.0 运行在 Java 21 或更高版本上。无需自行安装：名称中带 `-jre` 的发行包已包含 Java 运行时，Docker 镜像中也已包含。只有不含 Java 的发行包和 WAR 需要已安装的 Java。

查看版本：

```bash
java -version
```

不必更改系统的 Java。如果 `PATH` 中的 `java` 版本较低，只要在 `bin/env.bat`（Linux：`bin/env.sh`）中写上 Java 21 的安装文件夹，就只有 VarSQL 使用该 Java。请参阅[安装与启动](/02-Installation/01-app-installation.md#java-path)。

## 选择运行方式

| 方式 | 需要 | 说明 |
| --- | --- | --- |
| 包含 Java 的发行包（推荐） | 无 | [安装与启动](/02-Installation/01-app-installation.md) |
| 不含 Java 的发行包 | Java 21 | [安装与启动](/02-Installation/01-app-installation.md) |
| 仅 WAR | Java 21，（可选）Tomcat 10.1 或更高版本 | [安装与启动](/02-Installation/01-app-installation.md#war-only) |
| Docker | Docker | [使用 Docker 运行](/docs/Installation/docker) |

可直接运行的发行包不需要 Tomcat，Web 服务器已包含在 `varsql.war` 中。

## 存储空间

设置、内部数据库、上传和导出的文件以及日志都保存在同一个**安装路径**（`varsql-home`）下。升级时保留这个文件夹，数据就会原样保留，因此请把它放在不会被删除的位置，并定期备份。
