---
sidebar_position: 6
description: "Upgrade VarSQL, including what changes when moving from 1.x to 2.0."
---

# Upgrading

Always **back up the install path** before upgrading.

## Tomcat bundle

1. Stop Tomcat.
2. Back up the `varsql-home` folder.
3. Replace only the `apache-tomcat` folder with the one from the new bundle. Leave `varsql-home` as it is.
4. Start Tomcat.

## Docker

Follow [Run with Docker](./04-docker.md#upgrading): pull the new image and recreate the container with the same volume.

## From 1.x to 2.0

The runtime changed in 2.0.

| Item | 1.x | 2.0 |
| --- | --- | --- |
| Java | 17 | 21 or later |
| Tomcat | 9 | 10.1 or later |
| Address | `/varsql` | `/varsql/app/` |

:::caution
The embedded meta database (H2) was upgraded, so a `varsql.mv.db` file created by 1.x cannot be opened by 2.0 directly. Back up the install path first and follow the H2 migration steps in [`docs/08-BOOT3-MIGRATION-LOG.md`](https://github.com/varsqlinfo/varsql/blob/master/docs/08-BOOT3-MIGRATION-LOG.md) (Korean) in the repository.
:::

The code template syntax also changed. Handlebars templates from 1.x do not run in 2.0: rewrite them using [Code templates](../03-feature/user/05-table-template-create.md) or reset them to the defaults.
