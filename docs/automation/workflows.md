---
title: Multi-Step Workflows & TaskFlows
description: Coordinate durable multi-step automations using CoreFlow TaskFlows, ACP subagents, and event delivery hooks
---

# Multi-Step Workflows & TaskFlows

CoreBlow coordinates durable multi-step automations through **TaskFlows** (`src/tasks/task-flow-registry.types.ts`) and **CoreFlow** background orchestration, tracking execution revisions, blocked states, wait conditions, and delivery destinations cleanly across restarts.

## TaskFlow Lifecycle (`TaskFlowRecord`)

Every managed workflow (`syncMode: "managed" | "task_mirrored"`) maintains an explicit state machine:

| Field | Role |
| --- | --- |
| `flowId` / `controllerId` | Unique workflow identifier and owning controller plugin/agent |
| `ownerKey` | Originating session or owner key for authorization (`task-flow-owner-access.ts`) |
| `status` | `"queued"` → `"running"` → `"waiting"` / `"blocked"` → `"succeeded"` / `"failed"` / `"cancelled"` / `"lost"` |
| `currentStep` & `revision` | Monotonic step tracking and optimistic concurrency revision counter |
| `stateJson` & `waitJson` | Structured workflow checkpoint and pending wait payload |
| `requesterOrigin` | `DeliveryContext` so terminal notifications return to the triggering channel and thread |

## Inspecting Workflows From CLI

Operators monitor background runs and flows directly via `coreblow flows`:

```bash
coreblow flows list
coreblow flows list --status running
coreblow flows show <flowId>
coreblow flows cancel <flowId>
```

## Combining Webhooks, Cron, and Subagents

A production CoreBlow workflow typically chains three primitives together:

1. **Trigger**: A [Scheduled Cron job](/automation/scheduled-tasks), [Webhook route](/automation/webhooks-auto), or operator message kicks off a managed flow or isolated agent turn.
2. **Parallel Fan-Out**: The coordinator invokes ACP coding harnesses or `subagent` workers inside bound [Channel Threads](/channels/channel-threading) while parent state remains in `waiting`.
3. **Resumption & Delivery**: When child runs finish or an external webhook resumes the waiting step, the flow transitions to `"succeeded"` and delivers a summary back via `requesterOrigin`.

## Related Pages

- [Multi-Agent Orchestration](/concepts/multi-agent) — CoreFlow coordination & subagent architecture
- [CLI: flows](/cli/flows) — Managing background TaskFlows and child tasks
- [API Automation](/automation/api-automation) — Triggering workflows over HTTP and WebSocket RPC
