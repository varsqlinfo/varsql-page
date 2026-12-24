---
sidebar_position: 3
description: "Compare tables and objects between two databases or schemas in VarSQL step by step: choose source and target, read the result, compare columns and download it as HTML, Excel or PDF."
---

# DB compare

Compares the objects of two databases (or two schemas) and shows what is different. Use it to check the differences between development and production before a release. It only reads both databases and never changes them.

## 1. Choose what to compare

Log in as a manager, open the user menu at the top right and choose **Manager**, then open **DB compare** in the left menu.

| Item | Description |
| --- | --- |
| Source | The database and schema to compare from |
| Target | The database and schema to compare with. It can be the same database with another schema |
| Object type | Table, View, Function, Index, Trigger or Sequence. The list depends on the database |
| Sync scrolling | Scrolls the source and target lists together |

Press **Compare**. The databases you can choose are the ones you manage.

![Choosing source and target](/img/screens/db-compare/en/2-select.png)

## 2. Read the result

The object lists of both sides appear at the top, and **Results** below them. The numbers after each name, such as `[4/4]`, are the objects shown and the total.

![Comparison result](/img/screens/db-compare/en/3-result.png)

| Status | Meaning |
| --- | --- |
| Different | The object exists on both sides but is not the same |
| Missing in target | Only the source has it |
| Missing in source | Only the target has it |
| Same | No difference |

Each status shows its count and share, and the line under an object name summarises the difference, for example the number of columns and how many columns differ.

## 3. Compare the columns of a table

Click an object in the lists or in the result. **Comparison info** on the right shows the columns of both sides next to each other: column name, data type, key, default, nullable and description.

![Column comparison](/img/screens/db-compare/en/4-detail.png)

- **Yellow cells**: the column exists on both sides but this attribute differs (here the length of `TITLE`).
- **Red rows**: the column exists on one side only (here `VIEW_CNT` is only in the target).
- **Compare view**: when on, a column missing on the other side is shown there as an empty row (`-----`) so that the rows line up.
- **Ignore case**: treats names that differ only in upper and lower case as the same.

For objects other than tables, such as views and functions, the DDL of both sides is shown side by side with the differences marked.

## 4. See the differences in the list

Press the arrow in front of a **Different** object, or **Expand all**, to see what differs without leaving the list: the item, the column and the value on each side.

![Expanded differences](/img/screens/db-compare/en/5-expand.png)

## 5. Filter by status

Click a status card to see only the objects in that status. Press **Show all** to clear the filter. You can also search the object lists by name or description.

![Filtered by status](/img/screens/db-compare/en/6-filter.png)

## 6. Compare objects with different names

Objects are matched by name. To compare two objects whose names differ, for example a renamed table, select one in the source list and one in the target list and press **Select compare**.

![Select compare](/img/screens/db-compare/en/7-select-compare.png)

**Reverse compare** swaps source and target and compares again.

## 7. Download the result

Use the **Download** buttons above the result to save it as a file and share it.

| Format | Use |
| --- | --- |
| HTML | A report you can open in a browser |
| Excel | A workbook with the summary and the differences |
| PDF | A document for printing or attaching |
