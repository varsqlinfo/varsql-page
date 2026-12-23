---
sidebar_position: 8
description: "Convert table DDL to another database type, for example Oracle to PostgreSQL or MySQL, with VarSQL."
---

# Convert table DDL

Converts table definitions into DDL for another type of database. Use it when moving to a different database or creating the same structure elsewhere.

1. Open **Tools → Utilities → Convert table DDL**.
2. Enter the options.
   - Schema: the schema to convert
   - Database: the target database type
   - Tables: the tables to convert
3. Press **Convert** to get the DDL for the target database.
4. Review the result and download it.

:::tip
Data types differ between databases and do not always map one to one. Review the converted DDL before running it.
:::
