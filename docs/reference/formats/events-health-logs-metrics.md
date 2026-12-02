---
title: "Events, Health, Logs, Metrics & Rate-Limit Wire Formats"
description: "Payload shapes for WebSocket event frames, /healthz & /readyz probes, JSONL logs (logs.tail), usage telemetry, and sliding-window rate limits."
read_when:
  - Parsing Gateway JSONL logs, /readyz probes, usage metrics, or rate-limit responses
---

# Events, Health, Logs, Metrics & Rate-Limit Wire Formats

Payload shapes for WebSocket event frames, /healthz & /readyz probes, JSONL logs (logs.tail), usage telemetry, and sliding-window rate limits.

## Event Format Reference

The CoreBlow Gateway broadcasts live state transitions over WebSocket using typed JSON event frames defined in `GATEWAY_EVENTS`.

### Wire Envelope Schema

Every asynchronous event frame uses this top-level shape:

```json
{
  "type": "event",
  "event": "chat",
  "seq": 42,
  "payload": {
    "runId": "run_01J...",
    "sessionKey": "agent:default:web:main",
    "state": "delta"
  }
}
```

### Core Event Types

| Event Name | Payload Purpose |
| :--- | :--- |
| `connect.challenge` | Initial handshake challenge carrying cryptographic `nonce` |
| `tick` | Periodic heartbeat fired every `policy.tickIntervalMs` |
| `chat` | Streaming turn deltas, final message payloads, `aborted`, or `error` state |
| `agent` | Structured agent step and tool execution lifecycle updates |
| `session.message` / `session.tool` / `sessions.changed` | Session transcript and active run inventory updates |
| `presence` / `health` / `heartbeat` | Connected client roster and subsystem readiness updates |
| `cron` / `talk.mode` / `voicewake.changed` | Scheduler triggers and voice wake mode transitions |
| `exec.approval.requested` / `exec.approval.resolved` | Operator confirmation requests and decisions for host tools |
| `plugin.approval.requested` / `plugin.approval.resolved` | Plugin capability consent and approval events |
| `node.pair.*` / `device.pair.*` / `node.invoke.request` | Companion device pairing and node action dispatches |

## Health Format Reference

CoreBlow exposes consistent health and readiness shapes across unauthenticated HTTP probe endpoints and authenticated WebSocket `health` / `status` RPC calls.

### HTTP Probe Payloads (`/healthz` and `/readyz`)

- `GET /health` or `GET /healthz`: Returns HTTP `200 OK` with `{ "ok": true, "status": "live" }`.
- `GET /ready` or `GET /readyz`: Returns HTTP `200 OK` when ready or `503 Service Unavailable` during boot/shutdown. `canRevealReadinessDetails` limits verbose subsystem breakdowns (`failing`, `channels`, `uptimeMs`) to loopback requests or authenticated `Authorization: Bearer <token>` callers; unauthenticated remote probes receive concise readiness status without leaking host topology.

### WebSocket `health` & `status` RPC Shapes

Authenticated clients receive subsystem telemetry inside both the `hello-ok` `snapshot` object and direct `health` RPC calls:

```json
{
  "ok": true,
  "ts": 1764633600000,
  "cached": true,
  "channels": {
    "telegram": { "configured": true, "connected": true }
  }
}
```

Pass `{ "probe": true }` to bypass the `HEALTH_REFRESH_INTERVAL_MS` cache and execute live subsystem probes. Call `status` with `operator.admin` scope (`includeSensitive: true`) to include full configuration paths and diagnostic details.

## Log Format Reference

The CoreBlow Gateway emits structured JSON-lines (`JSONL`) records to `~/.coreblow/logs/gateway.log` and streams them over the WebSocket `logs.tail` RPC method.

### Record Schema

Each line represents one self-contained JSON object:

```json
{
  "ts": "2026-12-01T12:34:56.789Z",
  "level": "info",
  "subsystem": "gateway/http",
  "runId": "run_01J...",
  "message": "request completed",
  "meta": {
    "method": "POST",
    "path": "/v1/chat/completions",
    "status": 200,
    "durationMs": 412
  }
}
```

### Field Definitions

- `ts`: ISO-8601 UTC timestamp string.
- `level`: Severity (`debug`, `info`, `warn`, `error`, `fatal`).
- `subsystem`: Emitting module namespace (e.g., `gateway/ws`, `gateway/http`, `channels/slack`, `a2a`).
- `runId` / `sessionKey` (optional): Correlation identifiers for tracing multi-turn agent workflows.
- `message`: Concise human-readable summary string.
- `meta`: Structured contextual metadata with tokens, Authorization headers, and API keys masked automatically by redaction utilities.

### Cursor Tailing (`logs.tail`)

Call `logs.tail` (`operator.read` scope) with `{ cursor, limit, maxBytes }` to page backward or follow live appends smoothly in both CLI (`coreblow logs --follow`) and the Web Control UI `Logs` tab.

## Metrics Format Reference

Track inference volume, token breakdown, cache efficiency, and estimated provider spend through CoreBlow's `usage.status` and `usage.cost` RPCs as well as normalized OpenAI HTTP responses.

### WebSocket `usage.status` & `usage.cost` Payloads

```json
{
  "windowDays": 30,
  "totals": {
    "requests": 148,
    "inputTokens": 412500,
    "outputTokens": 84200,
    "cacheReadTokens": 195000,
    "totalCostUsd": 2.14
  },
  "byModel": [
    {
      "model": "anthropic/claude-sonnet-4-6",
      "requests": 112,
      "totalTokens": 582000
    }
  ]
}
```

### HTTP OpenAI Response `usage` Object

Responses from `/v1/chat/completions` and `/v1/responses` normalize provider token counts into consistent integer fields (`prompt_tokens`, `completion_tokens`, `total_tokens`), making downstream gateway proxies and cost aggregators uniform across cloud and local Ollama backends.

## Rate Limit Format Reference

When request rate, payload size, or pre-auth connection budgets are exceeded, the CoreBlow Gateway returns structured machine-readable error responses.

### HTTP `429 Too Many Requests` Format

`sendRateLimited` emits standard `Retry-After` headers in integer seconds alongside a JSON error envelope:

```http
HTTP/1.1 429 Too Many Requests
Content-Type: application/json; charset=utf-8
Retry-After: 45

{
  "error": {
    "type": "rate_limit_error",
    "message": "Too many failed authentication attempts. Retry after 45s."
  }
}
```

### WebSocket `hello-ok` Policy Object

Negotiated session framing thresholds appear immediately in `hello-ok.payload.policy`:

```json
{
  "maxPayload": 1048576,
  "maxBufferedBytes": 4194304,
  "tickIntervalMs": 15000
}
```

Clients exceeding `maxPayload` receive a WebSocket close/error frame before full JSON deserialization executes.

## Rate Limits Reference

Summary of built-in Gateway payload ceilings, request windows, and bounded read quotas enforced across CoreBlow interfaces.

### Endpoint Payload & Frequency Caps

| Surface / Endpoint | Limit / Bound | Constant / Mechanism |
| :--- | :--- | :--- |
| `POST /v1/chat/completions`, `/v1/responses` | `20 MB` request body | `DEFAULT_OPENAI_CHAT_COMPLETIONS_BODY_BYTES` |
| OpenAI vision image parts | `8` images max, `20 MB` total | `DEFAULT_OPENAI_MAX_IMAGE_PARTS`, `DEFAULT_OPENAI_MAX_TOTAL_IMAGE_BYTES` |
| Web UI chat image attachments | `5 MB` max (`png`, `jpeg`, `webp`, `gif`) | Web ChatView attachment validator |
| `POST /tools/invoke` | `2 MB` request body | `DEFAULT_BODY_BYTES` |
| `POST /hooks/*` | `20` requests / `60` seconds + dedupe | `createHooksRequestHandler` |
| `POST /a2a` | `256 KB` body, `1000` retained tasks | A2A JSON-RPC server & `A2ATaskStore` |
| `chat.history` RPC | `128 KB` max single message | `CHAT_HISTORY_MAX_SINGLE_MESSAGE_BYTES` |
| `workspace.files` RPC | `120` entries max, depth `2` | `WORKSPACE_LIST_MAX_ENTRIES`, `WORKSPACE_LIST_MAX_DEPTH` |
| `workspace.read` RPC | `64 KB` max preview payload | `WORKSPACE_PREVIEW_MAX_BYTES` |

### Authentication & Upgrade Throttling

Repeated invalid Bearer tokens or failed WebSocket `connect` handshakes trigger sliding-window IP lockouts (`429 Too Many Requests`), while `attachGatewayUpgradeHandler` bounds concurrent unauthenticated WebSocket upgrades.

## Related Documentation

- [Monitoring & Health Probes](/guides/observability/monitoring-and-health)
- [Formats Reference Index](/reference/formats)
