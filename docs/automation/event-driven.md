---
title: Event-Driven Automation & Heartbeats
description: Gateway heartbeat ticks, busy-lane suppression, HEARTBEAT_OK quiet acknowledgements, and scheduled wakeups
---

# Event-Driven Automation & Heartbeats

CoreBlow's **Heartbeat Runner** (`src/infra/heartbeat-runner.ts`) evaluates proactive tasks, system events, and pending agent commitments on periodic ticks or explicit wake requests while yielding automatically whenever user or cron lanes are busy.

## Heartbeat Suppression & Busy-Lane Safety

Before spawning a heartbeat turn, the runner inspects active Gateway queues (`HEARTBEAT_ALWAYS_BUSY_LANES = [CommandLane.Cron, CommandLane.CronNested]`) and returns typed skip reasons without interrupting foreground traffic:

| Skip Constant | Condition | Behavior |
| --- | --- | --- |
| `HEARTBEAT_SKIP_CRON_IN_PROGRESS` | A cron job is actively executing | Defers the heartbeat check cleanly |
| `HEARTBEAT_SKIP_LANES_BUSY` | Queued or active work exists on monitored lanes | Retries after lane congestion clears |
| `HEARTBEAT_SKIP_REQUESTS_IN_FLIGHT` | A reply turn is already active on the session | Prevents concurrent heartbeat overlap |

## Quiet Acknowledgements (`HEARTBEAT_OK`)

When nothing requires operator attention, heartbeat instructions tell the agent to respond with `HEARTBEAT_OK` (`HEARTBEAT_TOKEN`). `src/infra/heartbeat-events-filter.ts` and the runner suppress internal `HEARTBEAT_OK` acknowledgements (within `DEFAULT_HEARTBEAT_ACK_MAX_CHARS`) and prune noisy no-op turns from transcripts instead of pinging channels unnecessarily.

## Waking Heartbeats From Cron & Events

External automations and [Cron](/automation/scheduled-tasks) jobs can coordinate with the heartbeat loop in two wake modes:

- **`"now"`** — requests an immediate heartbeat wake via `requestHeartbeatNow`.
- **`"next-heartbeat"`** — queues a system event to be processed during the next scheduled `HEARTBEAT.md` (`DEFAULT_HEARTBEAT_FILENAME`) tick.

Heartbeat intervals, prompt task parsing (`parseHeartbeatTasks`, `resolveDueHeartbeatTasks`), and due commitment selection (`listDueCommitmentsForSession`, `selectCommitmentDeliveryBatch`) let operators run proactive periodic checks without hardcoding brittle pollers.

## Related Pages

- [Scheduled Tasks (Cron)](/automation/scheduled-tasks) — Exact schedules, intervals, and delivery targets
- [Webhooks Automation](/automation/webhooks-auto) — External push triggers into TaskFlows and Gmail Pub/Sub
- [Cron CLI](/cli/cron) — Inspecting and managing scheduled jobs
