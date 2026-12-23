---
sidebar_position: 10
description: "Generate SQL, MyBatis statements and Java beans from tables with VarSQL code templates."
---

# Code templates

Register templates that turn table information into SQL, MyBatis statements, Java beans or any other code, and run them from the object right-click menu.

## Creating a template

1. Open **Tools → Settings → Code generation**.
2. Add a menu (group) and name it.
3. Add a sub-menu.
   - Name
   - Display mode: Insert into editor / Result window
   - Template
4. Preview the result with the example table. Errors are reported with line and column.
5. Press **Apply**.

Settings can be **exported / imported** as a JSON file and **reset to defaults**.

## Using a template

Right-click a table (or view) in the object list and choose your menu.

## Syntax

Templates use JEXL syntax and run on the server.

| Syntax | Meaning |
| --- | --- |
| `${expression}` | Prints a value |
| `$$ statement` | A line starting with `$$` is script (`if` / `for` / `var`) and prints nothing |
| `${h:function()}` | Helper function |

Available values

- `table`: `name`, `remarks`
- `columns`: the list of columns. Each has `name`, `typeName`, `typeCode`, `constraints`, `comment`, `nullable` and more

Helper functions: `camelCase`, `pascalCase`, `upperCase`, `lowerCase`, `capitalize`, `bind`, `quote`, `join`, `names`, `sep`, `addChar`, `isPk`, `pkColumns`, `pkExcludeColumns`, `excludeColumns`, `javaType`

### Example: MyBatis insert

```
insert into ${table.name} (${h:join(h:names(columns), ', ')})
values (${h:join(h:bind(h:camelCase(h:names(columns))), ', ')});
```

### Example: delete by primary key

```
$$ var pks = h:pkColumns(columns);
delete from ${table.name}
$$ for (var i = 0; i < size(pks); ++i) { var c = pks[i];
${i == 0 ? 'where' : '  and'} ${c.name} = ${h:bind(c.name)}
$$ }
;
```

The full syntax is described under **Help** in the settings dialog.

:::caution
Handlebars templates from 1.x do not run in 2.0. Rewrite them in the new syntax or reset them to the defaults.
:::

## Convert text

The same syntax is used for **Convert text** templates. Select text in the SQL editor and press **Convert text** on the toolbar: the selection is split by line break, tab, comma or space and passed to the template. Use it to turn a list of values into an IN list or a string array.
