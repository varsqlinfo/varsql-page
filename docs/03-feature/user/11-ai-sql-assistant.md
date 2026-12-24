---
sidebar_position: 2
description: "Write, modify and fix SQL in plain words with the VarSQL AI SQL assistant (text to SQL)."
---

# AI SQL assistant

Describe what you need in plain words and AI writes the SQL. Press the **AI** button on the SQL editor toolbar to open the panel at the right of the editor.

:::info
An administrator must register a provider API key and a model in [AI settings](/03-feature/admin/02-ai-settings.md) first. When no model is available, the panel only shows a notice.
:::

## Asking

| Target | What it does |
| --- | --- |
| New SQL | Writes new SQL from your description |
| Modify current SQL | Changes the SQL in the editor. If there is a selection, only that part is changed |
| Fix an error | When the latest run failed, a **Fix with AI** button appears above the input |

Choose the model at the top of the panel. Press **Modify this SQL** on an answer and your next question continues from that answer.

## Applying an answer

Answers are never inserted into the editor or executed automatically. You apply them with the buttons on the answer card.

| Button | Action |
| --- | --- |
| Replace SQL | Replaces the whole editor content with the answer |
| Insert at cursor | Inserts at the cursor (or over the selection) |
| Replace selection | Replaces the part that was selected when you asked |
| Compare | Shows the editor SQL and the answer side by side before replacing |

- If the editor changed after you asked, the compare view opens so you can confirm first.
- Applied changes can be undone with `Ctrl+Z`.
- Parameters used in the answer are added to the parameter panel.

The conversation and the question you were typing are kept when you close the panel.
