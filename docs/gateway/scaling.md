---
title: Gateway Scaling
description: Concurrency bounds, lane queuing, SQLite WAL capacity, and multi-host A2A federation for CoreBlow Gateways.
---

# Gateway Scaling

Scale CoreBlow workloads vertically through per-session lane concurrency and multi-provider pooling, or horizontally by federating specialized Gateways over the Agent-to-Agent (A2A) protocol.

## Session Lanes & Concurrency Controls

Within a single Gateway process, CoreBlow serializes turns inside each session key (`agent:<agentId>:<scope>`) while allowing independent sessions, cron jobs, and subagent workers to execute concurrently:

- **Per-session ordering**: Prevents race conditions on conversation transcripts, memory writes, and tool execution states.
- **CoreFlow orchestration**: Long-running goals and Kanban tasks spawn isolated worker runs that report progress over Gateway events (`agent`, `chat`, `kanban.*`, `goals.*`) without blocking primary interactive chat.
- **Connection & payload caps**: WebSocket framing enforces configurable `maxPayload`, `maxBufferedBytes`, and pre-auth upgrade budgets to keep memory predictable under bursty traffic.

## Local Persistence Characteristics

CoreBlow stores session metadata, memory chunks, FTS5 indexes, and task ledgers in local SQLite (`WAL` mode) databases under `~/.coreblow/`:

- Concurrent readers never block writers during memory search or session listing.
- `A2ATaskStore` bounds retained federated tasks (default `maxTasks = 1000`) to avoid unbounded memory growth.

## Multi-Host Federation via A2A

When teams outgrow a single host, deploy domain-specific CoreBlow Gateways on separate machines and connect them via JSON-RPC `POST /a2a` (`tasks/send`, `tasks/get`, `tasks/cancel`) with `tools.agentToAgent.enabled` and explicit `allow` lists.

## Related Documentation

- [Gateway Load Balancing](/gateway/load-balancing)
- [Agent API](/api/agent-api)
- [Gateway Deployment](/gateway/deployment)
