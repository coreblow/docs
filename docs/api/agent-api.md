---
title: Agent API
description: WebSocket RPC methods, CoreFlow goal contracts, Kanban orchestration, and A2A federation endpoints for running CoreBlow agents.
---

# Agent API

The Agent API covers starting and steering agent turns, managing long-running CoreFlow goal contracts, coordinating Kanban task boards, and delegating tasks between federated CoreBlow Gateways over A2A.

## Interactive Turn & Session Methods

| Method | Scope | Purpose |
| :--- | :--- | :--- |
| `agent` | `operator.write` | Start an agent run against a session key |
| `agent.wait` | `operator.read` | Wait for an active `runId` to settle |
| `chat.send` | `operator.write` | Submit a prompt or attachment turn to a session |
| `chat.history` | `operator.read` | Fetch bounded message history (up to `128 KB` single-message cap) |
| `chat.abort` | `operator.write` | Abort an in-flight streaming run |
| `sessions.create` / `sessions.send` / `sessions.steer` / `sessions.abort` | `operator.write` | Manage subagent and headless worker sessions |

## CoreFlow Goals & Kanban RPCs

| Method | Scope | Purpose |
| :--- | :--- | :--- |
| `goals.list` / `goals.get` / `goals.draft` | `operator.read` | Inspect persistent `GoalContractStore` entries |
| `goals.set` / `goals.wait` / `goals.cancel` / `goals.command` | `operator.write` | Launch, supervise, or cancel autonomous `/goal` runs |
| `kanban.list` | `operator.read` | List tasks (`todo`, `in_progress`, `review`, `done`, `blocked`) |
| `kanban.create` / `kanban.claim` / `kanban.update` / `kanban.complete` | `operator.write` | Atomic CAS `claimLock` task orchestration |

## Agent-to-Agent (A2A) Federation

When the `a2a` extension is enabled alongside `tools.agentToAgent.enabled`, the Gateway mounts JSON-RPC 2.0 federation endpoints:

- `GET /.well-known/agent.json`: Publishes the host Agent Card descriptor.
- `POST /a2a`: Accepts `tasks/send`, `tasks/get`, and `tasks/cancel` JSON-RPC 2.0 requests (`256 KB` payload ceiling, `auth: "gateway"` with `trusted-operator` context, `A2ATaskStore` default `maxTasks = 1000`).

Outbound A2A calls enforce `assertSafeA2aUrl` (HTTPS-only, blocking loopback, `.local`, `.internal`, and private IPv4/IPv6 ranges against SSRF) and redact sensitive strings via `redactA2aOutboundText`.

## Related Documentation

- [CoreFlow War Room & Orchestration](/api/rest-api)
- [WebSocket API](/api/websocket-api)
- [Gateway Scaling](/guides/operations/backup-and-performance)
