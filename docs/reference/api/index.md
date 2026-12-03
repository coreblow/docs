---
title: "Gateway HTTP & WebSocket API Reference"
description: "Complete HTTP, OpenAI-compatible, WebSocket JSON-RPC, A2A, and CoreHub API reference for the CoreBlow Gateway."
read_when:
  - Looking up Gateway HTTP routes, OpenAI /v1/* endpoints, A2A JSON-RPC, or WebSocket handshakes
---

# Gateway API Reference

Complete reference for the CoreBlow Gateway HTTP and WebSocket control plane (`127.0.0.1:19496` by default; `19001` under `--dev`).

## Base URLs & Authentication

- **HTTP API Base:** `http://127.0.0.1:19496`
- **WebSocket Control Plane:** `ws://127.0.0.1:19496`
- **Authentication:** Supply your Gateway token via `Authorization: Bearer <token>` on HTTP calls (or `connect.params.auth.token` during the WebSocket `hello-ok` handshake). Unauthenticated calls to protected endpoints return `401 Unauthorized` (`{"error":{"message":"Unauthorized","type":"unauthorized"}}`).

```bash
curl -fsS http://127.0.0.1:19496/health
```

## HTTP Endpoints

| Method & Path | Auth | Description |
| --- | --- | --- |
| `GET` / `HEAD /health`, `/healthz` | Public | Liveness probe returning `{"ok":true,"status":"live"}` |
| `GET` / `HEAD /ready`, `/readyz` | Public (details require local or Bearer auth) | Readiness probe (`200` when ready, `503` when degraded) |
| `POST /v1/chat/completions` | Bearer (`operator.write`) | OpenAI-compatible chat completions (non-streaming JSON or SSE `stream: true`) |
| `POST /v1/responses` | Bearer (`operator.write`) | OpenResponses HTTP endpoint |
| `GET /v1/models` | Bearer (`operator.read`) | OpenAI-compatible model catalog list |
| `POST /v1/embeddings` | Bearer (`operator.write`) | OpenAI-compatible vector embeddings |
| `POST /tools/invoke` | Bearer (`operator.write` / `agent`) | Direct Gateway tool invocation (`{"ok":true,"result":...}`) |
| `GET /.well-known/agent.json` | Public | A2A Agent Card discovery metadata |
| `POST /a2a` | Gateway Bearer (`trusted-operator`) | A2A JSON-RPC 2.0 (`tasks/send`, `tasks/get`, `tasks/cancel`) |
| `POST /hooks/wake`, `/hooks/agent` | `X-CoreBlow-Token` or `Authorization: Bearer` | Inbound webhook dispatchers (query-string `?token=` rejected with `400`) |
| `GET/POST/DELETE /api/corehub/*`, `/api/cory/*` | Scoped operator Bearer + Origin check | CoreHub Storefront, `/goal`, War Room, E-Stop, Cory memory, and nodes APIs |

## OpenAI-Compatible Chat Completions (`POST /v1/chat/completions`)

```bash
curl -sS -X POST http://127.0.0.1:19496/v1/chat/completions \
  -H "Authorization: Bearer $COREBLOW_GATEWAY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "anthropic/claude-3-7-sonnet",
    "messages": [
      { "role": "system", "content": "You are a concise engineering assistant." },
      { "role": "user", "content": "Verify gateway readiness." }
    ],
    "stream": false
  }'
```

When `"stream": true` is supplied, the Gateway streams `text/event-stream` `chat.completion.chunk` frames terminated by `data: [DONE]`.

## A2A Federation (`/.well-known/agent.json` & `POST /a2a`)

```bash
# Discover agent card
curl -fsS http://127.0.0.1:19496/.well-known/agent.json

# Dispatch an A2A task over JSON-RPC 2.0
curl -sS -X POST http://127.0.0.1:19496/a2a \
  -H "Authorization: Bearer $COREBLOW_GATEWAY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": "req-1",
    "method": "tasks/send",
    "params": {
      "id": "task-101",
      "message": { "role": "user", "parts": [{ "type": "text", "text": "Run health summary" }] }
    }
  }'
```

Outbound A2A calls enforce `assertSafeA2aUrl` (HTTPS-only outside tests, blocks localhost/loopback/private RFC1918/link-local IPv4 and IPv6 SSRF targets) and `redactA2aOutboundText`.

## WebSocket JSON-RPC Control Plane

Clients connect to `ws://127.0.0.1:19496`, receive `connect.challenge`, send `connect` (`minProtocol: 3`, `maxProtocol: 3`, client metadata, Ed25519 device signature, auth token), and receive `hello-ok` containing server version, `features.methods`, `features.events`, and snapshot state.

| Method | Required Scope | Purpose |
| --- | --- | --- |
| `health`, `status` | `operator.read` | Live Gateway health cache/probe and channel status summary |
| `models.list` | `operator.read` | Returns `{ models, defaultModel }` (`defaultModel` is `null` if unconfigured) |
| `commands.list` | `operator.read` | Syncs slash commands and installed skills (`surface`: `tui` \| `web` \| `gateway`) |
| `chat.history`, `chat.send`, `chat.abort` | `operator.read` / `operator.write` | Read transcript, start streaming run, or abort active run |
| `workspace.files`, `workspace.read` | `operator.read` | Boundary-confined workspace file tree (`120` entries, depth `2`) and `64 KB` capped preview |
| `goals.list`, `goals.get`, `goals.set`, `goals.cancel` | `operator.read` / `operator.write` | Manage persistent CoreFlow `/goal` contracts |
| `kanban.list`, `kanban.create`, `kanban.claim`, `kanban.update`, `kanban.complete` | `operator.read` / `operator.write` | Multi-agent SQLite WAL Kanban operations |
| `exec.approval.resolve`, `tools.approve` | `operator.approvals` | Resolve pending tool/exec approval prompts |

## Error Codes

| HTTP Status | `error.type` | Meaning |
| :---: | :--- | :--- |
| `400` | `invalid_request_error` | Malformed JSON or invalid request parameters |
| `401` | `unauthorized` | Missing or invalid Bearer/Gateway credentials |
| `403` | `forbidden` | Insufficient operator scope (`missing scope: <scope>`) or disallowed Origin |
| `404` | — | Unknown route or resource |
| `413` | `invalid_request_error` | Request body exceeds configured byte cap |
| `429` | `rate_limited` | Auth failure rate limit exceeded (includes `Retry-After`) |

## Related

- [Gateway Overview](/user-guide/gateway)
- [WebSocket API](/reference/api/websocket-and-rest)
- [Gateway Authentication](/guides/security/authentication-and-rbac)
- [Web Control UI](/user-guide/web-control-ui)
