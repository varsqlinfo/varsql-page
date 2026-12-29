---
sidebar_position: 6
description: "升级 VarSQL：替换发行包文件、Docker，以及从 1.x 到 2.0 的变化。"
---

# 升级

升级前请务必**备份安装路径**（`varsql-home`）。

## 可直接运行的发行包

1. 用 `bin\stop.bat`（Linux：`bin/stop.sh`）停止 VarSQL。
2. 备份 `varsql-home` 文件夹。
3. 用新发行包中的文件替换 `app/varsql.war` 以及 `bin` 中的 `start` / `stop` 脚本。如果使用的是 `-jre` 发行包，也请替换 `jre` 文件夹。
4. 保留 `bin/env.bat`、`bin/env.sh`、`varsql-home`，以及放在 `app` 中的 JDBC 驱动 jar。
5. 用 `bin\start.bat`（Linux：`bin/start.sh`）启动。

## Docker

按照[使用 Docker 运行](/docs/Installation/docker#upgrading)中的步骤，拉取新镜像并用同一个卷重新创建容器。

## 从 1.x 到 2.0 {#from-1x}

2.0 的运行环境发生了变化。

| 项目 | 1.x | 2.0 |
| --- | --- | --- |
| Java | 17 | 21 或更高版本 |
| Tomcat | 9，需另行安装 | 不需要（自行部署 WAR 时需 10.1 或更高版本） |
| 地址 | `/varsql` | `/varsql/`（页面位于 `/varsql/app/` 下） |

:::caution
内置元数据库（H2）已升级，因此 1.x 创建的 `varsql.mv.db` 文件无法直接在 2.0 中打开。请先备份安装路径，再按照仓库中 [`docs/08-BOOT3-MIGRATION-LOG.md`](https://github.com/varsqlinfo/varsql/blob/master/docs/08-BOOT3-MIGRATION-LOG.md)（韩语）的 H2 迁移步骤操作。
:::

代码模板的语法也已更改。1.x 的 Handlebars 模板无法在 2.0 中运行：请参考[代码模板](/docs/feature/user/table-template-create)重写，或恢复为默认值。
