---
sidebar_position: 4
description: "Schedule data backups, DDL backups, SQL tasks and data migration with cron in VarSQL."
---

# Backup and scheduled tasks

Register backups and recurring work in the Manager screen and run them on a schedule.

## Task

- **SQL tasks**: register SQL to run as a task.
- **Data migration tasks**: register a task that copies data from a source database to a target database.

A task can be run right away or scheduled, and its run history is kept.

## Scheduler

- **Data backup**: backs up the data of the selected tables periodically.
- **DDL backup**: backs up the DDL of the selected objects periodically.
- **Task jobs**: bundle registered tasks in order and schedule them.

Schedules are cron expressions. A builder dialog lets you compose one and previews the next run times.

When a job finishes you are notified with a note, and the run history shows its status and message.
