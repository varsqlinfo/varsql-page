---
sidebar_position: 3
description: "Compare tables and objects between two databases or schemas and download the result as HTML, Excel or PDF."
---

# DB compare

Compares the objects of two databases (or two schemas). Use it to find the differences between development and production.

## Comparing

Open **DB compare** in the Manager screen.

| Item | Description |
| --- | --- |
| Source / schema | The database and schema to compare from |
| Target / schema | The database and schema to compare with |
| Object | Tables or another object type |

Press **Compare** to see the object lists of both sides and the result.

## Result

Objects fall into **different / missing in target / missing in source / same**. Click a status to filter by it.

- **Tables**: columns of both sides are shown side by side with different cells highlighted. Columns that exist on only one side are marked.
- **Other objects**: the difference of their DDL is shown.

### Comparing objects with different names

To compare two objects whose names differ, select one on each side and press **Select compare**. **Reverse compare** swaps source and target.

## Downloading the result

Download the comparison as **HTML**, **Excel** or **PDF** to share it.
