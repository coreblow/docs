---
title: coreblow sessions
description: Inspect, filter, and maintain stored conversation sessions across agents.
---

# coreblow sessions

List stored conversation sessions, inspect context window utilization, and run session-store cleanup across single or multiple agents.

## Usage

```bash
coreblow sessions [options] [command]
coreblow sessions --help
```

## Options

| Flag | Description |
| --- | --- |
| `--agent <id>` | Inspect sessions for a specific agent ID (default: configured default agent) |
| `--all-agents` | Aggregate sessions across all configured agents (default: `false`) |
| `--active <minutes>` | Filter to sessions updated within the last `N` minutes |
| `--store <path>` | Override explicit session store path |
| `--verbose` | Enable verbose output (default: `false`) |
| `--json` | Output session list as JSON (default: `false`) |

## Subcommands

| Subcommand | Description |
| --- | --- |
| `cleanup` | Run session-store maintenance and pruning now |

## Examples

```bash
# List sessions for the default agent
coreblow sessions

# Show sessions active in the last 2 hours across all agents
coreblow sessions --all-agents --active 120

# Inspect sessions as JSON
coreblow sessions --agent work --json

# Run session store cleanup
coreblow sessions cleanup
```

## Related

- [coreblow agent](/cli/agent)
- [coreblow tui](/cli/tui)
- [coreblow export-trajectory](/cli/export-trajectory)
