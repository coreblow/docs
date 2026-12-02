---
title: REST API
description: Complete HTTP REST surface of the CoreBlow Gateway including OpenAI endpoints, CoreHub, Cory memory, War Room, and health probes.
---

# REST API

While the Gateway uses WebSocket JSON-RPC for stateful interactive clients, it exposes a rich HTTP REST surface on port `18789` for external SDKs, automation webhooks, CoreHub governance, and container probes.

## Authentication & Security Headers

Non-loopback and state-changing REST calls require `Authorization: Bearer <token>` matching `gateway.auth.token` (or `password` / `trusted-proxy` auth). Every response sets `X-Content-Type-Options: nosniff` and `Referrer-Policy: no-referrer`, and Control UI routes enforce `X-Frame-Options: DENY` and a strict `Content-Security-Policy`.

## Endpoint Families

| Route Prefix / Path | Methods | Responsibility |
| :--- | :--- | :--- |
| `/health`, `/healthz`, `/ready`, `/readyz` | `GET` | Liveness and readiness probes |
| `/v1/models`, `/v1/embeddings`, `/v1/responses`, `/v1/chat/completions` | `GET`, `POST` | OpenAI-compatible model, embedding, and inference APIs |
| `/tools/invoke` | `POST` | Direct policy-checked tool invocation (`2 MB` body cap) |
| `/hooks/wake`, `/hooks/agent`, `/hooks/<mapping>` | `POST` | External trigger ingestion (`20`/`60s` rate cap) |
| `/.well-known/agent.json`, `/a2a` | `GET`, `POST` | Agent Card discovery & A2A JSON-RPC federation |
| `/api/corehub/status`, `/api/corehub/storefront`, `/api/corehub/system/estop` | `GET`, `POST` | Microkernel status, storefront lifecycle, Emergency Stop |
| `/api/corehub/sessions`, `/api/corehub/nodes`, `/api/corehub/mcp/servers` | `GET`, `POST`, `DELETE` | Unified session, remote node, and MCP server registries |
| `/api/corehub/war-room/rooms`, `/api/corehub/coreflow/rooms` | `GET`, `POST` | CoreFlow multi-agent War Room coordination |
| `/api/cory/search`, `/api/cory/layers`, `/api/cory/remember`, `/api/cory/wiki/compile` | `GET`, `POST`, `PUT`, `DELETE` | Built-in Cory memory, proposals, and knowledge wiki |

## Related Documentation

- [CoreBlow API Reference](/api-reference)
- [OpenAI Compatibility](/user-guide/gateway/http-and-openai-api)
- [HTTP Status Codes](/reference/status-codes)
