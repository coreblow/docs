---
title: Gateway Authentication & Scopes
description: Token, passphrase, trusted-proxy, Ed25519 device identity, Origin checks, and operator RBAC scopes in CoreBlow Gateway.
---

# Gateway Authentication & Scopes

CoreBlow Gateway enforces fail-closed authentication, origin validation, brute-force rate limiting, and least-privilege operator scopes across both HTTP and WebSocket connections.

## Authentication Modes

| Mode | Configuration | Behavior |
| --- | --- | --- |
| `token` (default) | `gateway.auth.mode: "token"` | Shared secret via `COREBLOW_GATEWAY_TOKEN` or config, sent as `Authorization: Bearer <token>` (HTTP) or `auth.token` (WS `connect`) |
| `password` | `gateway.auth.mode: "password"` | Passphrase verification (`--password` / `--password-file` / `auth.password`) |
| `trusted-proxy` | `gateway.auth.mode: "trusted-proxy"` | Accepts identity headers **only** when the peer socket matches `gateway.trustedProxies`; startup fails closed if `trustedProxies` is empty |
| `none` | `gateway.auth.mode: "none"` | Unauthenticated local testing only (restricted on non-loopback binds; readiness details hidden remotely) |

## Operator Scopes (`src/gateway/method-scopes.ts`)

Every Gateway RPC method and scoped HTTP route enforces an explicit operator scope (unclassified methods deny by default):

| Scope | Granted Capabilities |
| --- | --- |
| `operator.read` | `health`, `status`, `models.list`, `commands.list`, `chat.history`, `workspace.files`, `workspace.read`, `goals.list/get/draft`, `kanban.list`, `sessions.list`, `config.get` |
| `operator.write` | `chat.send`, `chat.abort`, `agent`, `send`, `poll`, `goals.set/wait/cancel`, `kanban.create/claim/update/complete`, `sessions.create/send/abort` |
| `operator.approvals` | `exec.approval.request`, `exec.approval.waitDecision`, `exec.approval.resolve`, `plugin.approval.*` |
| `operator.pairing` | `node.pair.*`, `device.pair.*`, `device.token.rotate`, `device.token.revoke`, `node.rename` |
| `operator.admin` | `config.*`, `exec.approvals.*`, `wizard.*`, `update.*`, `agents.create/update/delete`, `skills.install/update`, `secrets.reload`, `cron.*` |

## Browser Origin & Proxy Protection

- **Origin Validation:** Browser requests with an `Origin` header must match `gateway.controlUi.allowedOrigins` or the active local direct request rules (`checkBrowserOrigin`). Cross-origin mutations are rejected with `403 Origin not allowed`.
- **`trustedProxies` Deny-by-Default:** `X-Forwarded-For` and `X-Real-IP` headers are ignored unless the direct TCP peer IP belongs to `gateway.trustedProxies`.
- **Auth Rate Limiting:** Repeated failed HTTP/WS/hook auth attempts trigger per-client IP lockouts (`429 Too Many Requests` with `Retry-After`).

## Examples

```bash
# Generate a Gateway token via doctor if missing
coreblow doctor --generate-gateway-token

# Inspect RBAC roles and principal bindings
coreblow security rbac list

# Run a deep security audit against the live Gateway
coreblow security audit --deep
```

## Related

- [Proxy Configuration](/proxy-config)
- [Admin API](/api/admin-api)
- [coreblow security](/cli/security)
