---
title: Gateway Overview
description: Deep dive into CoreBlow Gateway startup, microkernel bootstrap, HTTP request stages, and WebSocket connection lifecycle.
---

# Gateway Overview

The CoreBlow Gateway coordinates the 12-service hybrid microkernel (`createMicrokernelServiceRegistry`), channel runtimes, WebSocket RPC dispatch, and HTTP endpoints in a single Node.js process.

## Request & Handshake Architecture

### HTTP Pipeline Ordering
Incoming HTTP requests on port `18789` are processed with baseline security headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, `Permissions-Policy`) through deterministic stages:

1. **Microkernel & CoreHub APIs:** `/api/corehub/*`, `/api/cory/*`, `/api/nodes`
2. **Inbound Hooks:** `/hooks/wake`, `/hooks/agent`, and custom hook mappings
3. **OpenAI & Tool Endpoints:** `/v1/models`, `/v1/embeddings`, `/tools/invoke`, `/v1/responses`, `/v1/chat/completions`
4. **Session & Attachment Helpers:** Session history/kill and managed outgoing image routes
5. **Canvas / A2UI & Plugin Routes:** Scoped canvas paths and extension routes such as `/.well-known/agent.json` and `/a2a`
6. **Control UI SPA Fallback:** Static assets and SPA shell from `dist/control-ui/`
7. **Health & Readiness Probes:** `/health`, `/healthz`, `/ready`, `/readyz`

### WebSocket Upgrade & `hello-ok` Handshake
1. Client opens a WebSocket upgrade to `ws://127.0.0.1:18789` (subject to pre-auth connection budget per client IP).
2. Gateway emits a `connect.challenge` event containing a cryptographic `nonce`.
3. Client responds with a `connect` request (`minProtocol: 3`, `maxProtocol: 3`, `client`, `role`, `scopes`, optional `device` Ed25519 signature, and `auth`).
4. Gateway validates credentials, RBAC scopes, and device pairing, then replies with `hello-ok` containing `server.version`, `features.methods`, `features.events`, `snapshot`, and `policy` (`maxPayload`, `tickIntervalMs`).

## Operational Commands

```bash
# Run foreground Gateway with verbose WebSocket compact logs
coreblow gateway run --verbose --compact

# Probe local + remote Gateway reachability and discovery
coreblow gateway probe

# Call a Gateway RPC method directly from CLI
coreblow gateway call models.list
```

## Related

- [Gateway Control Plane](/gateway)
- [Gateway Authentication](/gateway/authentication-gw)
- [Gateway Deployment](/gateway/deployment)
- [Gateway Troubleshooting](/gateway/troubleshooting)
