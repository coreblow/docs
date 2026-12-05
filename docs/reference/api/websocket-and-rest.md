---
title: "WebSocket JSON-RPC, REST Endpoints & SSE Streaming API"
description: "WebSocket v3 connect.challenge -> hello-ok protocol, operator scopes, REST families, HTTP SSE chunk frames, and streaming cancelation."
read_when:
  - Implementing WebSocket JSON-RPC clients or parsing SSE /v1/chat/completions streams
---

# WebSocket JSON-RPC, REST Endpoints & SSE Streaming API

WebSocket v3 connect.challenge -> hello-ok protocol, operator scopes, REST families, HTTP SSE chunk frames, and streaming cancelation.

## WebSocket API

CoreBlow's primary control-plane protocol is a typed WebSocket JSON-RPC stream on `ws://127.0.0.1:19496` (or `wss://` behind TLS). Every CLI command, Web Control UI tab, companion app, and paired device node communicates over this socket.

### Connection Handshake (`connect.challenge` -> `hello-ok`)

1. Client opens the WebSocket connection (protected by `attachGatewayUpgradeHandler` pre-auth limits and `checkBrowserOrigin`).
2. Gateway immediately sends `{ type: "event", event: "connect.challenge", payload: { nonce } }`.
3. Client responds with a `connect` request signing the v3 challenge payload using its Ed25519 device key (`coreblow.control.device.ed25519.v1` in Web UI) alongside shared `token` or `password` credentials and requested `scopes`.
4. Upon validation, Gateway returns `{ type: "res", ok: true, payload: { type: "hello-ok", protocol, server, features, snapshot, canvasHostUrl, auth, policy } }`.

`features.methods` and `features.events` enumerate live server RPC methods (`BASE_METHODS`) and event streams (`GATEWAY_EVENTS`) available on the session.

### Frame Types & Core Scopes

- **Request (`req`)**: `{ type: "req", id, method, params }`
- **Response (`res`)**: `{ type: "res", id, ok, payload | error }`
- **Event (`event`)**: `{ type: "event", event, payload, seq }`

Authorization enforces strict least-privilege scopes (`METHOD_SCOPE_GROUPS`):

- `operator.read`: `health`, `status`, `models.list`, `commands.list`, `plugins.list`, `chat.history`, `sessions.list`, `goals.list/get`, `kanban.list`, `workspace.files`, `workspace.read`, `logs.tail`, `usage.status`.
- `operator.write`: `agent`, `send`, `chat.send`, `chat.abort`, `goals.set/wait/cancel`, `kanban.create/claim/update/complete`, `sessions.create/send/steer/abort`.
- `operator.admin`: `config.*`, `plugins.setEnabled`, `secrets.*`, `exec.approvals.*`, `cron.*`, `agents.*`, `sessions.patch/reset/delete/compact`, `wizard.*`, `update.*`.
- `operator.approvals` / `operator.pairing`: Approval resolution and node/device pairing workflows.

Unclassified RPC methods default to deny (`403` missing-scope error).

## REST API

While the Gateway uses WebSocket JSON-RPC for stateful interactive clients, it exposes a rich HTTP REST surface on port `19496` for external SDKs, automation webhooks, CoreHub governance, and container probes.

### Authentication & Security Headers

Non-loopback and state-changing REST calls require `Authorization: Bearer <token>` matching `gateway.auth.token` (or `password` / `trusted-proxy` auth). Every response sets `X-Content-Type-Options: nosniff` and `Referrer-Policy: no-referrer`, and Control UI routes enforce `X-Frame-Options: DENY` and a strict `Content-Security-Policy`.

### Endpoint Families

| Route Prefix / Path | Methods | Responsibility |
| :--- | :--- | :--- |
| `/health`, `/healthz`, `/ready`, `/readyz` | `GET` | Liveness and readiness probes |
| `/v1/models`, `/v1/embeddings`, `/v1/responses`, `/v1/chat/completions` | `GET`, `POST` | OpenAI-compatible model, embedding, and inference APIs |
| `/tools/invoke` | `POST` | Direct policy-checked tool invocation (`2 MB` body cap) |
| `/hooks/wake`, `/hooks/agent`, `/hooks/<mapping>` | `POST` | External trigger ingestion (`20`/`60s` rate cap) |
| `/.well-known/agent.json`, `/a2a` | `GET`, `POST` | Agent Card discovery & A2A JSON-RPC federation |
| `/api/corehub/status`, `/api/corehub/storefront`, `/api/corehub/system/estop` | `GET`, `POST` | Microkernel status, storefront lifecycle, Emergency Stop |
| `/api/corehub/plugins`, `/api/corehub/plugins/:id/toggle` | `GET`, `POST` | Canonical plugin inventory and enable/disable lifecycle backed by `~/.coreblow/coreblow.json` |
| `/api/corehub/channels`, `/api/corehub/channels/:platform/configure`, `/api/corehub/channels/:platform/test` | `GET`, `POST` | Canonical channel status, credentials, and connectivity checks synced with `coreblow.json` |
| `/api/corehub/config` | `GET`, `PATCH`, `POST` | Redacted canonical config snapshot (`hash`) and `baseHash`-guarded merge patch (`409 Conflict` on stale hash, preserving redacted secrets) |
| `/api/corehub/sessions`, `/api/corehub/sessions/:id` | `GET`, `POST`, `DELETE` | Bidirectional session bridge unifying Desktop sessions with canonical Gateway `sessions.json` + JSONL transcripts (protects `main` session with `400`) |
| `/api/corehub/nodes`, `/api/corehub/mcp/servers` | `GET`, `POST`, `DELETE` | Remote node and MCP server registries |
| `/api/corehub/war-room/rooms`, `/api/corehub/coreflow/rooms` | `GET`, `POST` | CoreFlow multi-agent War Room coordination |
| `/api/cory/search`, `/api/cory/layers`, `/api/cory/remember`, `/api/cory/wiki/compile` | `GET`, `POST`, `PUT`, `DELETE` | Built-in Cory memory, proposals, and knowledge wiki |

## Streaming API

CoreBlow streams partial assistant tokens, reasoning tags, tool calls, and approval prompts over both HTTP Server-Sent Events (SSE) and native WebSocket JSON-RPC frames.

### HTTP SSE Streaming (`/v1/chat/completions` and `/v1/responses`)

Set `"stream": true` on OpenAI-compatible `POST /v1/chat/completions` or `POST /v1/responses` calls. `setSseHeaders` configures `Content-Type: text/event-stream`, `Cache-Control: no-cache`, and disables proxy buffering, then emits incremental chunks terminated cleanly by `writeDone` (`data: [DONE]`):

```bash
curl -N -X POST http://127.0.0.1:19496/v1/chat/completions \
  -H "Authorization: Bearer $COREBLOW_GATEWAY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "anthropic/claude-sonnet-4-6",
    "stream": true,
    "messages": [{"role": "user", "content": "Explain Gateway scopes."}]
  }'
```

### WebSocket Event Streaming (`chat`, `agent`, `exec.approval.requested`)

Interactive TUI and Web Control UI clients maintain persistent WebSocket connections after completing the `connect.challenge` -> `hello-ok` handshake:

1. Client sends `req` frame for `chat.send` (or `agent`) with `{ sessionKey, message, attachments }`.
2. Gateway emits `event` frames as the run progresses:
   - `chat` (`state: "delta" | "final" | "aborted" | "error"`) carrying incremental text and reasoning blocks.
   - `agent` carrying structured lifecycle phases and tool call transitions.
   - `exec.approval.requested` / `plugin.approval.requested` whenever operator confirmation is required before running a gated tool or command.
3. Client can interrupt any active turn cleanly with `chat.abort`.

## Stream Format Reference

CoreBlow emits real-time token and tool execution streams over Server-Sent Events (HTTP) and typed event frames (WebSocket).

### HTTP SSE Wire Format (`text/event-stream`)

When `"stream": true` is sent to `POST /v1/chat/completions` or `POST /v1/responses`, `setSseHeaders` disables response caching/buffering and writes standard `data:` lines followed by `writeDone`:

```text
data: {"id":"chatcmpl-01","object":"chat.completion.chunk","created":1764633600,"model":"anthropic/claude-sonnet-4-6","choices":[{"index":0,"delta":{"content":"Hello"},"finish_reason":null}]}

data: [DONE]
```

### WebSocket `chat` Event Stream Format

Interactive clients consume `event: "chat"` frames keyed by `runId` and `sessionKey`:

```json
{
  "type": "event",
  "event": "chat",
  "payload": {
    "runId": "run_01J...",
    "sessionKey": "agent:default:web:main",
    "state": "delta",
    "message": {
      "role": "assistant",
      "content": [{ "type": "text", "text": "Streaming update..." }]
    }
  }
}
```

Valid `state` transitions are `delta` -> `final`, `delta` -> `aborted` (via `chat.abort`), or `error`.

## Related Documentation

- [Gateway API Reference](/reference/api)
- [Status & Error Codes](/reference/api/status-and-error-codes)
