---
title: Web Debug & Logs Console
description: Live WebSocket RPC invocation, hello-ok snapshot inspector, event watcher, and JSONL log tailing in the Debug and Logs Control UI tabs.
---

# Web Debug & Logs Console

The **Debug** (`debug`) and **Logs** (`logs`) tabs provide built-in diagnostics and interactive RPC testing directly inside the CoreBlow Web Control UI — removing the need for external WebSocket debuggers or manual SSH tailing.

## Live RPC Runner & Event Watcher (`debug`)

Inside the **Debug** tab (`debug`):

- **Handshake & Snapshot Inspection**: View active `hello-ok` metadata (`protocol`, `server.version`, `server.connId`, `features.methods`, `features.events`, `policy`) alongside cached `health` and `status` outputs.
- **Interactive Method Invocation**: Call any `operator.read`, `operator.write`, or `operator.admin` WebSocket RPC (`models.list`, `commands.list`, `workspace.files`, `goals.list`, `kanban.list`, `usage.status`) with JSON parameter validation and formatted responses.
- **Real-Time Event Stream**: Watch live `tick`, `chat`, `agent`, `presence`, `sessions.changed`, `cron`, and `exec.approval.requested` frames arrive in chronological order.

## Live Log Tail (`logs`)

The **Logs** tab (`logs`) calls `logs.tail` over WebSocket to stream structured JSONL logs with level filters (`debug`, `info`, `warn`, `error`, `fatal`), substring filtering, and pause/resume auto-scroll controls.

## Related Documentation

- [Gateway Debugging](/debug/gateway-debug)
- [Log Format Reference](/reference/log-format)
- [WebSocket API](/api/websocket-api)
