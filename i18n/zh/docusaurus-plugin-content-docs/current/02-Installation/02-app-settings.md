---
sidebar_position: 3
description: "VarSQL 安装页面的步骤：界面语言、管理员账户、站点设置、元数据库和 JDBC 驱动上传、示例数据库、安装和重启服务器。"
---

# 首次设置

第一次打开 `http://127.0.0.1:12345/varsql/` 时会显示安装页面。共四个步骤，只需输入几项信息。

## 1. 开始

确认安装路径，选择界面语言（한국어、English、日本語、中文），然后点击**开始安装**。安装路径是 `varsql-home` 文件夹，或者你在 `VARSQL_HOME` 中写的文件夹。

![开始安装](/img/screens/setup/zh/1-start.png)

## 2. 管理员账户

创建首次登录用的管理员账号。

- **用户名**、**名称**、**电子邮件**
- **密码**：至少 3 个字符，同时包含数字和字母，并且与用户名不同

![管理员账户](/img/screens/setup/zh/2-account.png)

## 3. 站点设置

| 项目 | 说明 |
| --- | --- |
| 数据路径 | 保存上传文件的路径。默认为安装路径 |
| 字符集 | 默认 `UTF-8` |
| 文件保留期限(天) | 导出 / 导入文件的保留时间 |
| 元数据库类型 | 保存 VarSQL 自身数据（用户、数据库连接信息等）的数据库。默认为内置 H2 |

![站点设置](/img/screens/setup/zh/3-site.png)

使用默认的内置 H2（列表中显示为 **H2 (내장)**）时无需其他准备，点击**下一步**即可。

### 使用 H2 以外的元数据库

VarSQL 自身的数据可以保存在 MySQL、MariaDB、Oracle、SQL Server、PostgreSQL、CUBRID 或 Tibero 中。请事先准备一个空数据库（schema）和一个可以创建表和序列的账号。

1. 在**元数据库类型**中选择数据库。带有 **(无驱动)** 的类型表示服务器上还没有它的 JDBC 驱动。
2. 选择驱动 jar 文件并点击**上传驱动**。无需重启服务器即可继续安装。文件保存在 `varsql-home/jdbcDriver/meta` 中。
3. 输入 JDBC URL、数据库账号和密码。

![元数据库和 JDBC 驱动上传](/img/screens/setup/zh/3-metadb.png)

如果要手动添加驱动，请把 jar 放到发行包的 `app` 文件夹（与 `varsql.war` 同一位置）并重启 VarSQL。如果部署在自己的 Tomcat 上，请放到 Tomcat 的 `lib` 文件夹。

| 类型 | JDBC URL 示例 |
| --- | --- |
| MySQL | `jdbc:mysql://localhost:3306/varsql` |
| MariaDB | `jdbc:mariadb://localhost:3306/varsql` |
| Oracle | `jdbc:oracle:thin:@localhost:1521/ORCLPDB1` |
| SQL Server | `jdbc:sqlserver://localhost:1433;databaseName=varsql;encrypt=false` |
| PostgreSQL | `jdbc:postgresql://localhost:5432/varsql` |
| CUBRID | `jdbc:cubrid:localhost:33000:varsql:::?charset=UTF-8` |
| Tibero | `jdbc:tibero:thin:@localhost:8629:tibero` |

:::caution
H2 以外的元数据库尚未在实际服务器上充分验证。用于生产环境之前，请先进行测试安装。
:::

## 4. 示例数据库

选择是否创建示例数据库（`testdb`），以便立即试用 SQL。

![示例数据库](/img/screens/setup/zh/4-example.png)

## 5. 确认并安装

确认输入的内容后点击**安装**。需要修改时，点击**修改**回到相应步骤。安装需要一两分钟，并按步骤显示进度。

![确认安装内容](/img/screens/setup/zh/5-confirm.png)

## 6. 重启服务器

安装完成后，请重启 VarSQL，使其按新的设置运行。

```bash
# Windows
bin\stop.bat
bin\start.bat

# Linux / macOS
bin/stop.sh
bin/start.sh
```

等待约一分钟，然后点击安装页面上的**确认重启**，或者重新打开 `http://127.0.0.1:12345/varsql/`。出现登录页面后，用管理员账号登录。

## 7. 登录之后

- **打开数据库**：刚登录时没有打开的数据库。在顶部的**选择数据库**中选择 `testdb`，工作区随即打开，可以立即执行 SQL。
- **添加数据库和用户**：管理员在[数据库与管理者](/docs/feature/admin/database-and-manager)中注册数据库，管理者在[用户管理](/docs/feature/manager/user-management)中批准用户。
- **AI 功能**：在 [AI 设置](/docs/feature/admin/ai-settings)中注册 API Key。
