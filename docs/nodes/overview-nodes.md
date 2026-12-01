---
title: Node Host Overview
description: Architecture of the CoreBlow headless Node Host (src/node-host/runner.ts) connecting macOS, Linux, and Windows workers to the Gateway.
---

# Node Host Overview

The CoreBlow **Node Host** (`src/node-host/runner.ts`) is a lightweight headless worker process that connects local or remote machines to your central Gateway over WebSocket (`18789`) using Ed25519 device identity (`loadOrCreateDeviceIdentity`).

## Pairing Companion Compute Nodes

Run a Node Host when you want an agent coordinated by a central Gateway to execute inspected commands or device actions cleanly on a separate workstation or build host:

```bash
# Start a headless Node Host connecting to the Gateway
coreblow node run --host 127.0.0.1 --port 18789

# Install as a managed background daemon (launchd / systemd / schtasks)
coreblow node install
coreblow node status
```

Approve pending node pairing requests on the Gateway operator host via `coreblow nodes pending` and `coreblow nodes approve <requestId>`.

## Platform Identification & Persistence

`resolveNodeHostGatewayPlatform` reports normalized host platforms (`macos`, `windows`, `linux`) alongside capability banners (`NODE_SYSTEM_RUN_COMMANDS`, `NODE_EXEC_APPROVALS_COMMANDS`, `NODE_BROWSER_PROXY_COMMAND`). Persistent node config stores under `~/.coreblow/` (`ensureNodeHostConfig` / `saveNodeHostConfig`).

## Related Documentation

- [Paired Agent Nodes](/nodes/agent-nodes)
- [Node Tool Execution & Exec Policy](/nodes/tool-nodes)
- [Plugin & Custom Node Capabilities](/nodes/custom-nodes)
