---
title: coreblow cron
description: Manage scheduled 24/7 CoreFlow cron jobs, runs, and history via the Gateway scheduler.
---

# coreblow cron

Create, edit, pause, resume, run, and inspect 24/7 scheduled cron jobs executed through the Gateway scheduler.

## Usage

```bash
coreblow cron [options] [command]
coreblow cron --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `status` | Show cron scheduler status |
| `list` | List configured cron jobs |
| `add` | Add a new scheduled cron job |
| `edit <id>` | Edit or patch fields on an existing cron job |
| `enable <id>` / `disable <id>` | Enable or disable a cron job |
| `pause <id>` / `resume <id>` | Pause an active job or resume a paused job |
| `run <id>` | Trigger a cron job immediately for testing or debugging |
| `runs` | Show JSONL-backed cron execution history |
| `rm <id>` | Remove a cron job |

## Examples

```bash
# Check scheduler status and list jobs
coreblow cron status
coreblow cron list

# Trigger a cron job immediately and inspect run history
coreblow cron run <job-id>
coreblow cron runs
```

## Related

- [coreblow flows](/cli/flows)
- [coreblow system](/cli/system)
- [coreblow tui](/cli/tui)
