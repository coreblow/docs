---
title: Scheduled Cron Jobs (24/7 Scheduler)
description: Configure one-shot (--at), interval (--every), and timezone-aware (--cron --tz) scheduled automation jobs with top-of-hour staggering, isolated runs, and failure alerts.
read_when:
  - Scheduling recurring nightly audits, summaries, or background automations
  - Understanding top-of-hour stagger delays (--stagger vs --exact)
  - Routing isolated cron summaries and failure alerts to Slack, Discord, or webhooks
---

# Scheduled Cron Jobs (24/7 Scheduler)

CoreBlow's persistent **Cron Scheduler** (`CronService` in `src/cron/service.ts`) executes background schedules directly inside the Gateway daemon without external OS `crontab` maintenance.

## Schedule Types (`src/cron/types.ts`)

| Kind | CLI Flag | Definition | Typical Use Case |
| --- | --- | --- | --- |
| `"at"` | `--at <when>` | `{ kind: "at", at: ISO \| "+duration" }` | One-shot reminders (`--delete-after-run` or `--keep-after-run`) |
| `"every"` | `--every <duration>` | `{ kind: "every", everyMs, anchorMs? }` | Fixed periodic intervals (`10m`, `1h`, `6h`) |
| `"cron"` | `--cron <expr>` | `{ kind: "cron", expr, tz?, staggerMs? }` | 5-field or 6-field (seconds) cron expressions with optional IANA `--tz` |

### Top-of-Hour Staggering (`src/cron/stagger.ts`)

To prevent concurrent rate-limit spikes on `:00` schedules, recurring top-of-hour cron expressions apply `DEFAULT_TOP_OF_HOUR_STAGGER_MS` (`5 * 60 * 1000` ms = `5` minutes) by default. Customize or disable staggering per job using `--stagger <duration>` or `--exact` (`staggerMs: 0`).

## Session Targets & Delivery Controls

- **Isolated Agent Turn (`--session isolated`)**: Starts a clean session with `--message "<text>"` plus optional `--model`, `--thinking`, `--timeout-seconds`, and `--light-context`.
- **Main Session Injection (`--session main`)**: Enqueues a `systemEvent` (`--system-event "<text>"`) into the primary conversation with `--wake now` or `--wake next-heartbeat`.
- **Custom Session Key (`--session-key <key>`)**: Targets an explicit session route.
- **Announcements & Failure Escalation**: `CronDelivery` supports `"none"`, `"announce"` (`--announce --channel <channel> --to <dest>`), and `"webhook"`, plus `--best-effort-deliver` and `failureDestination` (`CronFailureAlert`) alerts after `after` consecutive errors.

```bash
coreblow cron add \
  --name "nightly-audit" \
  --cron "0 2 * * *" \
  --tz "UTC" \
  --session isolated \
  --message "Audit dependency posture and summarize findings." \
  --announce \
  --channel slack \
  --to "channel:C01234567"

coreblow cron list
coreblow cron runs --id nightly-audit --json
```

Manage jobs interactively anytime in the Web Control UI **Cron** (`cron`) tab or via `coreblow cron`.

## Related Documentation

- [Heartbeats & Event-Driven Automation](/guides/automation/heartbeats-and-events)
- [Workflows & TaskFlows](/guides/automation/workflows-and-taskflows)
- [Cron CLI Reference](/cli/cron)
