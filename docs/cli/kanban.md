---
title: coreblow kanban
description: Manage multi-agent SQLite WAL Kanban boards and atomic CAS task claims.
---

# coreblow kanban

Create, list, claim, and update tasks on CoreFlow's multi-agent **SQLite WAL Kanban** boards. Task claims use `BEGIN IMMEDIATE` compare-and-swap (`claim_lock`) semantics so concurrent agents never double-claim the same work item.

## Usage

```bash
coreblow kanban [options] [command]
coreblow kanban --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `list` | List tasks on a Kanban board (`--board`, `--status`, `--json`) |
| `add <title>` | Create a task on a Kanban board (`--board`, `-d/--description`, `--id`, `--json`) |
| `claim <taskId>` | Atomically claim a `todo` task using SQLite WAL `BEGIN IMMEDIATE` CAS (`--board`, `--worker`, `--json`) |
| `status [taskId]` | Show board summary or inspect/update a task status (`--board`, `--set`, `--claim-lock`, `--json`) |

## Task Status Values

`todo` · `in_progress` · `review` · `done` · `blocked`

## Examples

```bash
# Add a task to the default board
coreblow kanban add "Audit gateway origin checks" --description "Verify non-loopback rejections" --json

# List todo tasks on a named board
coreblow kanban list --board release-v26 --status todo

# Atomically claim a task for worker coder-1
coreblow kanban claim task_01abc --board release-v26 --worker coder-1 --json

# Mark a claimed task done using its claim lock token
coreblow kanban status task_01abc --board release-v26 --set done --claim-lock lock_xyz --json
```

## Related

- [coreblow flows](/cli/flows)
- [coreblow commitments](/cli/commitments)
- [coreblow tui](/cli/tui)
