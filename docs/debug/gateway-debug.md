---
title: Gateway Debugging
description: Live RPC inspection, WebSocket frame diagnostics, Emergency Stop checks, and verbose Gateway tracing in CoreBlow.
---

# Gateway Debugging

Inspect Gateway startup behavior, WebSocket RPC handshakes, event streams, and HTTP route dispatch using CoreBlow's built-in debugging utilities and Web Control UI `Debug` tab.

## CLI & Dev Instance Diagnostics

Isolate debugging safely from your primary background daemon with `--dev` (`19001` default port, separate profile state):

```bash
# Run an isolated Gateway on port 19001 with verbose logging
coreblow --dev gateway --verbose

# Tail structured JSONL gateway logs live
coreblow logs --follow --level debug

# Query live RPC methods directly from CLI
coreblow gateway call health --params '{"probe":true}'
```

## Using the Control UI `Debug` Tab

Open the **Debug** tab in the Web Control UI (`http://127.0.0.1:18789`) to:

1. Inspect live `hello-ok` snapshots (`protocol`, `server.connId`, `features.methods`, `policy`).
2. Issue interactive JSON-RPC calls (such as `status`, `models.list`, `commands.list`, `goals.list`, `kanban.list`) with instant JSON formatting.
3. Watch real-time `event` frames (`tick`, `chat`, `agent`, `presence`, `exec.approval.requested`) without attaching a packet sniffer.

## Checking Execution & E-Stop State

If agent runs or tool calls stall immediately, verify that Emergency Stop is disengaged (`/api/corehub/status`) and inspect pending execution approvals (`exec.approvals.get` or the inline chat approval modal).

## Related Documentation

- [Gateway Troubleshooting](/gateway/troubleshooting)
- [Network Debugging](/debug/network-debug)
- [WebSocket API](/api/websocket-api)
