---
title: HTTP Status Codes
description: Standard HTTP status codes and WebSocket close codes emitted by the CoreBlow Gateway across REST, webhooks, A2A, and health probes.
---

# HTTP Status Codes

Reference guide for HTTP status codes and JSON error causes returned by the CoreBlow Gateway.

## Common HTTP Status Codes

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

## Related Documentation

- [Gateway Troubleshooting](/getting-started/troubleshooting)
- [Rate Limits Reference](/reference/rate-limits-reference)
- [Middleware Reference](/reference/middleware-reference)
