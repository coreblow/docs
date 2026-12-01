---
title: API Automation
description: Script CoreBlow programmatically via Gateway HTTP endpoints, OpenAI-compatible chat routes, and WebSocket JSON-RPC
---

# API Automation

Beyond CLI scripts and messaging bots, external services and scripts can automate CoreBlow directly through the Gateway's authenticated **HTTP endpoints** and **WebSocket JSON-RPC** control plane.

## 1. Direct Tool Invocation (`POST /tools/invoke`)

Invoke registered agent tools synchronously over HTTP with bearer token authentication:

```bash
curl -sS http://127.0.0.1:18789/tools/invoke \
  -H "Authorization: Bearer $COREBLOW_GATEWAY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "tool": "sessions_list",
    "action": "json",
    "args": {},
    "sessionKey": "agent:main:main"
  }'
```

Respects tool policy, profile restrictions, and sandbox constraints identically to interactive sessions.

## 2. OpenAI-Compatible Chat Completions (`/v1/chat/completions`)

Existing SDKs and scripts can target CoreBlow models, memory, and agent personas using standard OpenAI client libraries pointed at `http://127.0.0.1:18789/v1` (with `COREBLOW_GATEWAY_TOKEN` as the API key). See [OpenAI Compatibility](/gateway/openai-compat).

## 3. WebSocket JSON-RPC & Cron RPC

Long-running controllers, Node Hosts, and admin tools connect to the Gateway WebSocket endpoint (`ws://127.0.0.1:18789`) to call typed RPC methods such as `cron.list`, `cron.add`, `cron.run`, `sessions.list`, and `agent`.

## Related Pages

- [Gateway HTTP & OpenAI APIs](/gateway/api) — Complete HTTP endpoint documentation
- [OpenAI Compatibility](/gateway/openai-compat) — Streaming SSE & model routing
- [CLI: gateway](/cli/gateway) — Token management and Gateway runtime flags
