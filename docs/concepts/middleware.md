---
title: Gateway Middleware
description: Security headers, authentication enforcement, rate limiting, origin validation, and approval gates across CoreBlow HTTP and WebSocket traffic.
---

# Gateway Middleware

CoreBlow protects every Gateway boundary using composable middleware layers evaluated before request handlers or WebSocket RPC dispatchers run.

## HTTP Request Middleware Stack

Every inbound HTTP request passes through ordered guards in `server-http.ts` and `http-common.ts`:

1. **Security headers (`setDefaultSecurityHeaders`)**: Applies `X-Content-Type-Options: nosniff` and `Referrer-Policy: no-referrer` on all routes; Control UI routes add `X-Frame-Options: DENY` and strict `Content-Security-Policy`.
2. **Authentication & rate limiting**: Evaluates `gateway.auth.mode` (`token`, `password`, `trusted-proxy`, or loopback `none`) and rejects brute-force probes with `429 Too Many Requests` + `Retry-After` (`sendRateLimited`).
3. **Body caps & content guards**: Bounds request payloads (`20 MB` on `/v1/chat/completions`, `2 MB` on `/tools/invoke`, `256 KB` on `/a2a`) and rejects query-string webhook secrets (`?token=`) on `/hooks/*` with `400 Bad Request`.
4. **Readiness redaction (`canRevealReadinessDetails`)**: Strips detailed diagnostics from `/ready` and `/readyz` unless the caller connects from loopback or presents a valid Bearer token.

## WebSocket & Tool Execution Guards

- **Upgrade & origin gates**: `attachGatewayUpgradeHandler` bounds pre-auth upgrade connections, while `checkBrowserOrigin` blocks unauthorized browser origins (`403 Forbidden`).
- **Scope checks (`METHOD_SCOPE_GROUPS`)**: Rejects unauthorized RPC calls cleanly with `sendMissingScopeForbidden`.
- **Execution approvals & E-Stop**: High-impact tool invocations pass through host allowlists (`exec.approvals.*`) and global Emergency Stop checks (`POST /api/corehub/system/estop`).

## Related Documentation

- [Middleware Reference](/reference/middleware-reference)
- [Gateway Authentication](/gateway/authentication-gw)
- [Gateway Rate Limiting](/gateway/rate-limiting-gw)
