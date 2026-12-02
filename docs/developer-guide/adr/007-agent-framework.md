---
title: "ADR-007: CoreFlow Orchestration & 12-Service Microkernel"
description: "Architectural Decision Record for deterministic multi-agent CoreFlow TaskFlows and 12-service microkernel separation"
read_when:
  - Reviewing architectural rationale for ADR-007: CoreFlow Orchestration & 12-Service Microkernel
---

# ADR-007: CoreFlow Orchestration & 12-Service Microkernel

## Status
Accepted

## Context
Complex background software engineering, research, and multi-channel automation tasks require durable step transitions, subagent thread delegation, and non-blocking event queues rather than brittle single-turn loops.

## Decision
Structure the Gateway runtime around a **12-service internal microkernel** and **CoreFlow** (`src/tasks/task-flow-registry.types.ts`) managed state machines (`queued` → `running` → `waiting`/`blocked` → `succeeded`/`failed`/`cancelled`) paired with isolated subagent lanes (`CommandLane.Cron`, `CommandLane.CronNested`) and ACP harness bridges.

## Consequences

### Positive
- Background flows survive Gateway restarts and report terminal summaries cleanly back to originating chat threads.
- Interactive user turns remain responsive while background work runs in isolated lanes.

### Negative
- Explicit lane scheduling and ownership tracking add orchestration state complexity compared to stateless scripts.
