---
title: Heartbeats, Proactive Commitments, and Event Wakeups
description: How CoreBlow Heartbeat Runner (src/infra/heartbeat-runner.ts) checks HEARTBEAT.md commitments proactively while yielding safely to busy cron/chat lanes with HEARTBEAT_OK noise suppression.
read_when:
  - Configuring periodic HEARTBEAT.md checks without interrupting live user turns
  - Suppressing idle heartbeat noise using HEARTBEAT_OK (HEARTBEAT_TOKEN)
  - Triggering immediate vs next-tick wakeups from hooks and cron jobs
---

# Heartbeats, Proactive Commitments, and Event Wakeups

CoreBlow's **Heartbeat Runner** (`src/infra/heartbeat-runner.ts`) evaluates proactive agent checks (`HEARTBEAT.md` / `DEFAULT_HEARTBEAT_FILENAME`), pending system events, and due commitments without blocking foreground user conversations.

## Opt-In HEARTBEAT.md Semantics

Default workspaces ship `HEARTBEAT.md` as a comment-only opt-in stub so newly initialized workspaces do not execute background heartbeat model turns until you add an explicit monitoring task. `isHeartbeatContentEffectivelyEmpty` (`src/auto-reply/heartbeat.ts`) skips lines that contain only whitespace, markdown comment headers, empty list markers, markdown code fence markers, or standalone `HEARTBEAT_OK` acknowledgements, treating files with no other lines as effectively empty.

## Busy-Lane Yielding & Skip Safety

Before starting a background heartbeat turn, the runner inspects active Gateway queues (`HEARTBEAT_ALWAYS_BUSY_LANES = [CommandLane.Cron, CommandLane.CronNested]`) and emits typed skip statuses whenever higher-priority traffic is active:

| Skip Constant | Condition | Runner Behavior |
| --- | --- | --- |
| `HEARTBEAT_SKIP_CRON_IN_PROGRESS` | A cron job is actively running | Defers the heartbeat cleanly |
| `HEARTBEAT_SKIP_LANES_BUSY` | Active/queued work exists on monitored lanes | Retries after congestion clears |
| `HEARTBEAT_SKIP_REQUESTS_IN_FLIGHT` | A foreground reply turn is currently active | Prevents concurrent overlap |

## Quiet Acknowledgements (`HEARTBEAT_OK`)

When routine periodic inspection finds nothing urgent for an operator, prompts instruct the agent to reply `HEARTBEAT_OK` (`HEARTBEAT_TOKEN`). `src/infra/heartbeat-events-filter.ts` detects these quiet acknowledgements (within `DEFAULT_HEARTBEAT_ACK_MAX_CHARS`) and prunes no-op turns cleanly from chat transcripts rather than spamming connected channels.

## Combining Cron & Wake Modes (`"now"` vs `"next-heartbeat"`)

External hooks (`POST /hooks/wake`), main-session cron jobs (`--wake`), and task orchestrators schedule follow-ups cleanly via:

- **`"now"`**: Requests immediate evaluation through `requestHeartbeatNow`.
- **`"next-heartbeat"`**: Enqueues a system event processed alongside scheduled tasks (`parseHeartbeatTasks`, `resolveDueHeartbeatTasks`) and due agent commitments (`listDueCommitmentsForSession`, `selectCommitmentDeliveryBatch`) on the next idle tick.

## Related Documentation

- [Scheduled Cron Jobs (24/7)](/guides/automation/cron-scheduled-tasks)
- [Gateway Webhooks & Triggers](/guides/automation/webhooks)
- [Agent Workspaces & HEARTBEAT.md](/user-guide/agent-workspaces)
