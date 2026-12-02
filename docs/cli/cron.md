---
title: coreblow cron
description: Manage scheduled 24/7 CoreFlow cron jobs, runs, and history via the Gateway scheduler.
read_when:
  - Creating, pausing, triggering, or inspecting 24/7 scheduled cron jobs
  - Reviewing JSONL cron run history and failure states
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
coreblow cron runs --json
```

## Failure & Recovery

| Failure Symptom | Likely Cause | Recovery Action |
| --- | --- | --- |
| Job fires up to `5` minutes past `:00` | Default `DEFAULT_TOP_OF_HOUR_STAGGER_MS` load protection | Pass `--exact` or custom `--stagger <duration>` when exact minute precision is required |
| Scheduled run silently skipped/failed | Missing channel target or Gateway scheduler offline | Inspect `coreblow cron runs --id <job-id> --json` and confirm Gateway running |

## Related

- [coreblow flows](/cli/flows)
- [coreblow system](/cli/system)
- [coreblow tui](/cli/tui)
