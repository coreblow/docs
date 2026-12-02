---
title: coreblow flows
description: Inspect and manage CoreFlow multi-step task workflows and child tasks.
---

# coreblow flows

Inspect, monitor, and cancel **CoreFlow** TaskFlows and their child tasks from the command line.

## Usage

```bash
coreblow flows [options] [command]
coreblow flows --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `list` | List recorded CoreFlow TaskFlows (`--status <status>`, `--json`) |
| `show <lookup>` | Show detailed status and child tasks for a TaskFlow by ID or lookup token (`--json`) |
| `cancel <lookup>` | Request cancellation of a running TaskFlow (`--json`) |

## Options

| Flag | Description |
| --- | --- |
| `--status <status>` | Filter `flows list` by workflow status |
| `--json` | Emit machine-readable JSON (default: `false`) |
| `-h, --help` | Display help for command |

## Examples

```bash
# List all recorded CoreFlow TaskFlows
coreblow flows list

# Filter active workflows as JSON
coreblow flows list --status running --json

# Inspect child tasks and execution status for a specific flow
coreblow flows show flow_01abc

# Cancel a running workflow
coreblow flows cancel flow_01abc
```

## Related

- [coreblow kanban](/cli/kanban)
- [coreblow commitments](/cli/commitments)
- [CoreFlow (War Room)](/user-guide/coreflow-microkernel)
