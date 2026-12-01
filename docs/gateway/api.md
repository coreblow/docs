---
title: Gateway API
description: Summary of CoreBlow Gateway HTTP, WebSocket JSON-RPC, A2A, and CoreHub microkernel endpoints.
---

# Gateway API

The CoreBlow Gateway exposes unified **WebSocket JSON-RPC** and **HTTP REST/SSE** interfaces on the configured Gateway port (`18789` by default).

## Interface Summary

| Surface | Transport | Primary Use Case |
| --- | --- | --- |
| **Control Plane RPC** | WebSocket (`ws://127.0.0.1:18789`) | Real-time chat (`chat.send`, `chat.history`, `chat.abort`), `models.list`, `commands.list`, `workspace.*`, `goals.*`, `kanban.*`, node invoke, approvals |
| **OpenAI-Compatible API** | HTTP (`POST /v1/chat/completions`, `POST /v1/responses`, `GET /v1/models`, `POST /v1/embeddings`) | Drop-in integration with OpenAI SDKs and HTTP clients |
| **Direct Tool Invoke** | HTTP (`POST /tools/invoke`) | Invoke registered Gateway/agent tools programmatically |
| **A2A Protocol** | HTTP (`GET /.well-known/agent.json`, `POST /a2a`) | External Agent-to-Agent JSON-RPC 2.0 (`tasks/send`, `tasks/get`, `tasks/cancel`) |
| **CoreHub & Cory APIs** | HTTP (`/api/corehub/*`, `/api/cory/*`) | Storefront, consent/rollback, `/goal`, War Room, E-Stop, and Cory memory operations |
| **Probes & Hooks** | HTTP (`/health`, `/ready`, `/hooks/*`) | Liveness/readiness checks and authenticated webhook triggers |

## Quick Verification

```bash
# Liveness probe (public)
curl -fsS http://127.0.0.1:18789/health

# Readiness probe with detailed status (requires Bearer token off-loopback)
curl -fsS -H "Authorization: Bearer $COREBLOW_GATEWAY_TOKEN" \
  http://127.0.0.1:18789/readyz

# Query models over WebSocket RPC via CLI
coreblow gateway call models.list
```

## Related

- [Full Gateway API Reference](/api-reference)
- [WebSocket API](/api/websocket-api)
- [REST API](/api/rest-api)
- [OpenAI Compatibility](/gateway/openai-compat)
