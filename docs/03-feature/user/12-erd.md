---
sidebar_position: 3
description: "View a database schema as an ERD in the browser, edit and save it, compare versions and download PNG or SVG."
---

# ERD

**Tools → Utilities → View ERD** draws the tables and relations of a schema.

![ERD](/img/screens/erd.png)

## Viewing

- Choose a schema to draw its tables (with columns) and foreign key relations.
- Zoom with the wheel, drag the background to pan, drag tables to move them.
- Click a table to highlight its relations. Collapse a table with the triangle in its header.
- Find tables and columns with the input on the toolbar (`Ctrl+F`).
- **Infer relations by name**: for databases without foreign keys, draws a relation where a column has the same name as the single primary key of another table.
- **New Window** opens the diagram in its own window.

## Editing and saving

Turn on **Edit mode** to change tables, columns and relation lines. **Save** stores the ERD of that schema on the server; from then on the saved diagram is shown.

- **Reload from DB**: keeps the layout and updates the contents to match the database.
- If someone else saved first, you are told, and on confirmation your schema is saved on top of the latest version.

Editing the ERD never changes the actual database.

## Comparing history

Every save keeps a version. In **Compare history**, pick a version to see the diagram as it was, and compare it with the current screen or another version. Added, removed and changed tables, columns and relations are listed, and you can load the chosen version back onto the screen.

## Downloading an image

**Download image** (PNG) or **SVG** downloads the whole diagram, regardless of the current zoom, in the colours of the current theme.
