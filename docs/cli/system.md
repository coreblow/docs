---
title: coreblow system
description: Manage Gateway system events, heartbeats, and live presence entries.
---

# coreblow system

Enqueue Gateway system events, control periodic heartbeat execution, and inspect live system presence entries.

## Usage

```bash
coreblow system [options] [command]
coreblow system --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `event` | Enqueue a system event and optionally trigger a heartbeat turn |
| `heartbeat` | Inspect or control Gateway heartbeat execution |
| `presence` | List active system presence entries |

## Examples

```bash
# Inspect active system presence entries
coreblow system presence

# Inspect heartbeat controls
coreblow system heartbeat --help

# Enqueue a system event
coreblow system event --help
```

## Related

- [coreblow gateway](/cli/gateway)
- [coreblow cron](/cli/cron)
- [coreblow flows](/cli/flows)
