---
sidebar_position: 1
description: "The VarSQL SQL editor: run and format SQL, autocomplete, file tabs, parameters and result download."
---

# SQL editor

Pick a database from the selector at the top and its workspace opens in a tab. Open database tabs are restored the next time you log in.

![SQL workspace](/img/screens/workspace-light.png)

## Layout

| Panel | Contents |
| --- | --- |
| Objects | Choose a schema and browse tables, views, functions, indexes, triggers and sequences |
| Metadata | Columns and DDL of the selected object |
| SQL | The editor and SQL file tabs |
| Result | Result / Column / Log / Execution plan |

Drag panels to move and resize them. **Tools → Reset layout** restores the default arrangement.

## Running SQL

- `Ctrl+Enter` runs the selection, or everything when nothing is selected.
- Set the number of rows to fetch with **LIMIT**, left of the file tabs.
- While a statement runs you see the elapsed time and a **Cancel** button.
- On error, the message is shown and the failing line is marked.

## Editing

| Feature | How |
| --- | --- |
| Autocomplete | While typing or with `Ctrl+Space`. Suggests keywords, tables / views, and the columns and aliases of the tables in the statement, following the SQL dialect of the database |
| Format | `Shift+Alt+F` |
| Save / Save all | `Ctrl+S` / `Ctrl+Shift+S` |
| Find / Replace | **Search** menu |
| Convert text | Transforms the selected text with a template (IN list, string array and so on) |
| Text Diff | **Tools → Text Diff** compares two texts side by side |
| Send as a note | Sends the selected SQL to another user |

## SQL files

SQL is organised in file tabs and saved on the server. Open tabs, their order and the cursor position are kept. Click **File** at the left of the editor to open the list of saved files.

## Parameters

MyBatis-style parameters are supported.

```sql
select * from TB_BOARD
 where BOARD_CODE = #{boardCode}
 order by ${orderColumn}
```

Enter values in **Parameters** at the right of the toolbar. If a name has no value, an input row is created for you before the statement runs. Parameter values are saved with the SQL file.

## Working with results

- Select a range of cells in the result grid to copy it.
- Right-click menu: copy, insert column names, row detail, **Download** (Excel / CSV / XML / JSON, all rows or the selection).
- **History** at the right of the Result panel shows recent query results without running them again.
- The **Log** tab shows success or failure per statement.

## Generating SQL from objects

Right-click a table in the object list to view its data, copy its name, generate SQL (select / insert / update / delete and more), run a [code template](/03-feature/user/05-table-template-create.md) or export data. Double-click a table to query it.

## Theme and settings

- **Tools → Theme Settings**: choose a light or dark theme per database.
- **Tools → Settings → Editor settings**: font, font size, tab size, line numbers, word wrap, minimap.

![Dark theme](/img/screens/workspace-dark.png)
