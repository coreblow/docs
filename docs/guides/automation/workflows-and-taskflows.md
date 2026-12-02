---
title: Multi-Step Workflows and Durable TaskFlows
description: Track long-running automations with TaskFlowRecord state machines (queued, running, waiting, blocked, succeeded), CoreFlow Kanban DAGs, and coreblow flows CLI monitoring.
read_when:
  - Building resilient multi-step workflows across cron triggers, webhooks, and subagents
  - Inspecting or cancelling active TaskFlows with coreblow flows
  - Understanding optimistic revision concurrency and requesterOrigin delivery
---

# Multi-Step Workflows and Durable TaskFlows

CoreBlow persists multi-step automations across Gateway restarts through **TaskFlows** (`src/tasks/task-flow-registry.types.ts`) and **CoreFlow** background coordination.

## TaskFlow State Machine (`TaskFlowRecord`)

Managed workflows (`syncMode: "managed" | "task_mirrored"`) record explicit state transitions and delivery bindings:

| Field | Purpose |
| --- | --- |
| `flowId` / `controllerId` | Unique workflow ID and owning plugin or agent controller |
| `ownerKey` | Originating session/owner validated by `task-flow-owner-access.ts` |
| `status` | `"queued"` -> `"running"` -> `"waiting"` / `"blocked"` -> `"succeeded"` / `"failed"` / `"cancelled"` / `"lost"` |
| `currentStep` & `revision` | Current execution stage and optimistic concurrency revision counter |
| `stateJson` & `waitJson` | Structured workflow checkpoint and external resume payload |
| `requesterOrigin` | `DeliveryContext` returning final summaries directly to the triggering chat thread |

## Managing TaskFlows from CLI

```bash
coreblow flows list
coreblow flows list --status running
coreblow flows show <flowId>
coreblow flows cancel <flowId>
```

## Combining Triggers, Fan-Out & Delivery

1. **Ingress Trigger**: A [Cron Schedule](/guides/automation/cron-scheduled-tasks), [Webhook](/guides/automation/webhooks), or `/goal` contract launches a managed TaskFlow.
2. **Parallel Fan-Out**: The coordinator delegates subagent or ACP coding runs inside bound channel threads while parent workflow state waits cleanly in `"waiting"`.
3. **Checkpoint Resumption**: Completion events or external webhooks resume waiting stages without losing revision history, posting final reports back via `requesterOrigin`.

## Related Documentation

- [CoreFlow Orchestration & Microkernel](/user-guide/coreflow-microkernel)
- [API & CI/CD Automation](/guides/automation/api-and-ci-automation)
- [Flows CLI Reference](/cli/flows)
