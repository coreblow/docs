---
title: coreblow commitments
description: List and dismiss tracked autonomous agent commitments.
---

# coreblow commitments

Inspect and dismiss autonomous agent commitments tracked across CoreFlow sessions and background turns.

## Usage

```bash
coreblow commitments [options] [command]
coreblow commitments --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `list` | List tracked commitments (`--agent`, `--status`, `--all`, `--json`) |
| `dismiss <ids...>` | Dismiss one or more tracked commitments by ID (`--json`) |

## Options

| Flag | Description |
| --- | --- |
| `--agent <id>` | Filter commitments by agent ID |
| `--status <status>` | Filter by status: `pending`, `sent`, `dismissed`, `snoozed`, or `expired` |
| `--all` | Include dismissed and expired commitments (default: `false`) |
| `--json` | Output as machine-readable JSON (default: `false`) |

## Examples

```bash
# List active pending commitments
coreblow commitments list

# Include dismissed and expired entries for a specific agent as JSON
coreblow commitments list --agent ops --all --json

# Dismiss completed or obsolete commitments by ID
coreblow commitments dismiss cmt_01abc cmt_02def
```

## Related

- [coreblow flows](/cli/flows)
- [coreblow kanban](/cli/kanban)
- [coreblow cron](/cli/cron)
