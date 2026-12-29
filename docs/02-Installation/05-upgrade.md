---
sidebar_position: 6
description: "Upgrading VarSQL: replacing the package files, Docker, and what changed from 1.x to 2.0."
---

# Upgrading

Always **back up the install path** (`varsql-home`) before upgrading.

## Ready-to-run package

1. Stop VarSQL with `bin\stop.bat` (Linux: `bin/stop.sh`).
2. Back up the `varsql-home` folder.
3. Replace `app/varsql.war` and the `start` / `stop` scripts in `bin` with the ones from the new package. If you use a package with `-jre`, replace the `jre` folder too.
4. Leave `bin/env.bat`, `bin/env.sh`, `varsql-home` and any JDBC driver jars you put in `app` as they are.
5. Start VarSQL with `bin\start.bat` (Linux: `bin/start.sh`).

## Docker

Follow [Run with Docker](/02-Installation/04-docker.md#upgrading): pull the new image and recreate the container with the same volume.

## From 1.x to 2.0 {#from-1x}

The runtime changed in 2.0.

| Item | 1.x | 2.0 |
| --- | --- | --- |
| Java | 17 | 21 or later |
| Tomcat | 9, installed separately | Not needed (10.1 or later if you deploy the WAR yourself) |
| Address | `/varsql` | `/varsql/` (the screens are under `/varsql/app/`) |

:::caution
The embedded meta database (H2) was upgraded, so a `varsql.mv.db` file created by 1.x cannot be opened by 2.0 directly. Back up the install path first and follow the H2 migration steps in [`docs/08-BOOT3-MIGRATION-LOG.md`](https://github.com/varsqlinfo/varsql/blob/master/docs/08-BOOT3-MIGRATION-LOG.md) (Korean) in the repository.
:::

The code template syntax also changed. Handlebars templates from 1.x do not run in 2.0: rewrite them using [Code templates](/03-feature/user/05-table-template-create.md) or reset them to the defaults.
