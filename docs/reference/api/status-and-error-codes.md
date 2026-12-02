---
title: "HTTP Status Codes, Error Envelopes & Security Guards"
description: "HTTP status mapping, JSON-RPC / OpenAI / A2A error shapes, security/execution error codes, and Gateway middleware enforcement guards."
read_when:
  - Handling Gateway HTTP error codes, JSON-RPC rejections, or sandbox error strings
---

# HTTP Status Codes, Error Envelopes & Security Guards

HTTP status mapping, JSON-RPC / OpenAI / A2A error shapes, security/execution error codes, and Gateway middleware enforcement guards.

## HTTP Status Codes

Reference guide for HTTP status codes and JSON error causes returned by the CoreBlow Gateway.

### Common HTTP Status Codes

| Status | Meaning | Typical CoreBlow Trigger |
| :--- | :--- | :--- |
| `200 OK` | Request succeeded | Valid REST, `/v1/*`, `/tools/invoke`, `/healthz`, or `/readyz` response |
| `400 Bad Request` | Malformed request or policy violation | Passing `?token=` query string to `/hooks/*` (`createHooksRequestHandler`), invalid JSON, or missing required fields |
| `401 Unauthorized` | Missing or invalid credentials | Absent/mismatched Bearer token (`sendUnauthorized`) |
| `403 Forbidden` | Insufficient scope or blocked origin | Missing `operator.admin`/`operator.write` scope (`sendMissingScopeForbidden`) or `checkBrowserOrigin` block |
| `404 Not Found` | Unknown route or resource | Disabled plugin endpoint or non-existent session/draft ID |
| `405 Method Not Allowed` | Unsupported HTTP verb | Sending `GET` to POST-only `/v1/*`, `/tools/invoke`, or `/hooks/*` routes |
| `413 Payload Too Large` | Request body exceeded limit | Exceeding `20 MB` on `/v1/chat/completions`, `2 MB` on `/tools/invoke`, or `256 KB` on `/a2a` |
| `429 Too Many Requests` | Rate limit or lockout triggered | Auth brute-force limiter or `/hooks/*` `20`/`60s` burst exceeded (`Retry-After` attached) |
| `503 Service Unavailable` | Gateway initializing or draining | `/ready` or `/readyz` before startup finishes or during shutdown |

## Security & Execution Error Codes

Machine-readable error codes and rejection signatures emitted when security boundaries, sandbox checks, or skill locks block an operation.

### Sandbox, Execution & Policy Error Codes

| Error Code / Prefix | Component | Trigger Condition |
| :--- | :--- | :--- |
| `DAYTONA_NOT_IMPLEMENTED` / `MODAL_NOT_IMPLEMENTED` / `VERCEL_NOT_IMPLEMENTED` | `multi-backend-executor.ts` | Unconfigured or unimplemented cloud MicroVM backend (`modal`, `vercel` fail closed) |
| `SYSTEM_RUN_DENIED: allowlist miss` | `node-host/exec-policy.ts` | Command missing from paired node allowlist or blocked shell wrapper (`sh -c`, `cmd.exe /c`) |
| `SKILL_LOCKED` | `skill-synthesizer-service.ts` | Attempted mutation or rollback of a human-certified locked skill (`locked: true`) |
| `[OWASP ASI01] Trust Zone Violation` | `trust-zones.ts` | Lower Trust Zone (`0`/`1`) attempted restricted memory or operator mutation |
| `pin_first_board_resolution` | `kanban-db.ts` | Pinned worker (`COREBLOW_KANBAN_DB`) attempted switching Kanban boards |

### Gateway HTTP & RPC Security Rejections

- `400 Bad Request`: Passing `?token=` in `/hooks/*` query strings (`createHooksRequestHandler`).
- `401 Unauthorized`: Invalid or absent Gateway Bearer token (`sendUnauthorized`).
- `403 Forbidden`: Insufficient `operator.*` scope (`sendMissingScopeForbidden`), `checkBrowserOrigin` rejection, or `PersistentRbacStore` fail-closed denial.
- `429 Too Many Requests`: Sliding-window auth brute-force lockout or `/hooks/*` `20`/`60s` rate ceiling.

## Error Format Reference

CoreBlow normalizes error payloads cleanly across HTTP REST endpoints, WebSocket JSON-RPC frames, and A2A handlers while passing emitted messages through `SecretRedactor` so credentials never leak in stack traces or detail strings.

### WebSocket JSON-RPC Error Frame

Failed RPC calls set `"ok": false` on the matching request `id`:

```json
{
  "type": "res",
  "id": "req_01J...",
  "ok": false,
  "error": {
    "code": "FORBIDDEN",
    "message": "Missing required scope: operator.admin",
    "details": {
      "method": "config.apply"
    }
  }
}
```

### HTTP REST & OpenAI Error Envelope

HTTP handlers in `http-common.ts` and `openai-http.ts` emit standard JSON `{ "error": { "type", "message" } }` bodies with `Content-Type: application/json; charset=utf-8` (and `Retry-After` on HTTP `429`).

### A2A JSON-RPC 2.0 Error Envelope (`POST /a2a`)

```json
{
  "jsonrpc": "2.0",
  "id": "task-1",
  "error": {
    "code": -32602,
    "message": "Invalid A2A task parameters"
  }
}
```

## Middleware Reference

Technical summary of the built-in security and protocol guards enforced inside CoreBlow's Gateway HTTP and WebSocket pipeline.

### Security Guards & Helper Matrix

| Guard / Helper | Location | Enforcement Behavior |
| :--- | :--- | :--- |
| `setDefaultSecurityHeaders` | HTTP common | Sets `X-Content-Type-Options: nosniff` and `Referrer-Policy: no-referrer`; adds `X-Frame-Options: DENY` and strict `Content-Security-Policy` on Control UI responses |
| `checkBrowserOrigin` | Gateway WS/HTTP | Validates `Origin` headers against loopback or configured `gateway.controlUi.allowedOrigins` |
| `trustedProxies` resolver | Auth/IP layer | Ignores `X-Forwarded-For`, `Forwarded`, and `X-Real-IP` unless proxy source IP matches configured CIDRs (deny-by-default) |
| Auth Rate Limiter | Auth middleware | Tracks per-source auth failures in sliding windows and emits `429` + `Retry-After` (`sendRateLimited`) |
| `METHOD_SCOPE_GROUPS` | WS dispatcher | Enforces `operator.read`, `operator.write`, `operator.admin`, `operator.approvals`, and `operator.pairing`; defaults unclassified RPCs to `403` (`sendMissingScopeForbidden`) |
| `assertSafeA2aUrl` / SSRF guard | A2A & web tools | Blocks plain HTTP outside tests plus loopback, `.local`, `.internal`, and private/link-local IP ranges |

## Related Documentation

- [Gateway API Reference](/reference/api)
- [Network Hardening & Security](/guides/security/network-hardening)
