---
title: Gateway Authentication & Trusted Proxy Auth
description: Secure Gateway WebSocket and HTTP ingress using token authentication, Tailscale identity, and trusted-proxy CIDR verification.
read_when:
  - Configuring COREBLOW_GATEWAY_TOKEN or gateway.auth.mode
  - Running CoreBlow behind Authentik, Authelia, Cloudflare Access, Nginx, or Caddy trusted-proxy auth
---

# Gateway Authentication & Trusted Proxy Auth

CoreBlow protects WebSocket RPCs (`chat.*`, `sessions.*`, `goals.*`, `exec.approvals.*`) and HTTP APIs (`/v1/chat/completions`, `/tools/invoke`) using fail-closed authentication (`src/gateway/credential-planner.ts`, `src/gateway/server-runtime-config.ts`).

## Supported Authentication Modes (`gateway.auth.mode`)

| Mode | Requirements & Behavior | Best For |
| --- | --- | --- |
| **`"token"` (Recommended Default)** | Clients send bearer/connect token matching `COREBLOW_GATEWAY_TOKEN` or `gateway.auth.token` SecretRef | Localhost, Docker, VPS, Studio Desktop, CI scripts |
| **`"trusted-proxy"`** | Gateway delegates identity verification to an upstream identity-aware reverse proxy listed strictly in `gateway.trustedProxies` | Enterprise SSO (Cloudflare Access, Authentik, Authelia, oauth2-proxy, Tailscale Identity) |
| **`"none"`** | Disables gateway token verification (**loopback testing only—fails audit on exposed binds**) | Ephemeral local CI test harnesses |

## Hard Validation Invariants for `trusted-proxy`

From `src/gateway/server-runtime-config.test.ts`, CoreBlow **fails startup closed** if `auth.mode === "trusted-proxy"` is misconfigured:

1. **`gateway.trustedProxies` must be non-empty:** Missing or empty `trustedProxies` aborts startup (`gateway auth mode=trusted-proxy requires gateway.trustedProxies to be configured`).
2. **Loopback Proxy Consistency:** When `gateway.bind === "loopback"`, `gateway.trustedProxies` **must include `127.0.0.1`, `::1`, or a loopback CIDR (`127.0.0.0/8`)** so spoofed headers cannot arrive from untrusted peers.

```json5
{
  gateway: {
    bind: "loopback",
    trustedProxies: ["127.0.0.1", "::1"],
    auth: {
      mode: "trusted-proxy",
    },
    controlUi: {
      allowedOrigins: ["https://coreblow.internal.example"],
    },
  },
}
```

> **Warning:** Never place `trustedProxies: ["0.0.0.0/0"]` in production. Pin the exact proxy IP or internal Docker/Kubernetes ingress CIDR so external clients cannot forge proxy headers directly against the Gateway port.

## WebSocket Method Scopes (`METHOD_SCOPE_GROUPS`)

Once authenticated, WebSocket sessions receive least-privilege capability scopes enforced fail-closed by `METHOD_SCOPE_GROUPS`:

- **`operator.read`:** Read status, `health`, `sessions`, `models.list`, `usage.status`, `logs.tail`, `goals.list`, `goals.get`
- **`operator.write`:** Send chat turns (`chat.send`), trigger runs, draft/command goals (`goals.draft`, `goals.command`)
- **`operator.admin`:** Modify config, mutate skills/extensions, approve pairing requests, or set goals (`goals.set`, `goals.cancel`)

## Related Guides

- [Security & RBAC](/guides/security/authentication-and-rbac)
- [Gateway Configuration & Bind Modes](/user-guide/gateway/configuration)
- [HTTP Endpoints & OpenAI Compatibility](/user-guide/gateway/http-and-openai-api)
