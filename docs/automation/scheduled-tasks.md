---
title: Scheduled Tasks (Cron 24/7)
description: Schedule one-shot, interval, and staggered cron jobs with isolated agent execution and channel delivery
---

# Scheduled Tasks (Cron 24/7)

CoreBlow's built-in **Cron Scheduler** (`CronService` in `src/cron/service.ts`) persists scheduled automation jobs on the Gateway and executes them continuously with deterministic staggering, isolated agent runs, failure alerts, and automatic channel delivery.

## Schedule Types (`src/cron/types.ts`)

Every cron job defines one of three schedule kinds:

| Kind | CLI Flag | Structure | Use Case |
| --- | --- | --- | --- |
| `"at"` | `--at <when>` | `{ kind: "at", at: ISO \| "+duration" }` | One-shot reminders (`--delete-after-run` or `--keep-after-run`) |
| `"every"` | `--every <duration>` | `{ kind: "every", everyMs, anchorMs? }` | Fixed interval jobs (`10m`, `1h`, etc.) |
| `"cron"` | `--cron <expr>` | `{ kind: "cron", expr, tz?, staggerMs? }` | 5-field or 6-field (seconds) cron expressions with optional IANA timezone (`--tz`) |

### Top-of-Hour Staggering (`src/cron/stagger.ts`)

To avoid simultaneous API spikes on `:00` schedules, recurring top-of-hour cron expressions automatically apply `DEFAULT_TOP_OF_HOUR_STAGGER_MS` (`5 * 60 * 1000` ms = `5` minutes). Override or disable this per job with `--stagger <duration>` or `--exact` (`staggerMs: 0`).

## Session Targets & Payloads

- **Main session (`--session main`)**: injects a `systemEvent` payload (`--system-event "<text>"`) into the agent's main conversation and wakes it (`--wake now` or `--wake next-heartbeat`).
- **Isolated run (`--session isolated`)**: launches a clean agent turn (`--message "<text>"`) with optional `--model`, `--thinking`, `--timeout-seconds`, and `--light-context`.
- **Custom session key (`--session-key <key>`)**: targets a specific session route directly.

## Delivery & Failure Alerts

Isolated jobs announce summaries cleanly back to any channel (`--announce --channel <channel> --to <dest>`) or suppress chat delivery (`--no-deliver`). `CronDelivery` supports `"none"`, `"announce"`, and `"webhook"` modes, `--best-effort-deliver`, and separate `failureDestination` / `CronFailureAlert` escalation after `after` consecutive failures.

```bash
coreblow cron add \
  --name "nightly-audit" \
  --cron "0 2 * * *" \
  --tz "UTC" \
  --session isolated \
  --message "Audit dependency vulnerabilities and summarize actionable updates." \
  --announce \
  --channel slack \
  --to "channel:C01234567"

coreblow cron list
coreblow cron status
```

## Related Pages

- [CLI: cron](/cli/cron) — Complete `coreblow cron` subcommand reference
- [Event-Driven Automation](/automation/event-driven) — Idle heartbeat wakeups & autonomous commitments
- [Workflows & TaskFlows](/automation/workflows) — Multi-step durable background orchestration
