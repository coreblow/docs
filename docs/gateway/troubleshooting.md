---
title: Gateway Troubleshooting
description: Diagnose and resolve startup port conflicts, WebSocket auth failures, origin blocks, and reverse proxy issues in CoreBlow.
---

# Gateway Troubleshooting

Resolve common CoreBlow Gateway startup, authentication, WebSocket handshake, and reverse proxy issues using built-in diagnostic commands.

## First-Line Diagnostic Commands

Run these checks before editing configuration files manually:

```bash
# Inspect overall runtime, auth, and daemon state
coreblow doctor

# Verify network sockets, DNS, and port reachability
coreblow doctor --net

# Check gateway reachability and deep channel health
coreblow gateway status
coreblow health
```

## Common Issues and Fixes

### Port `18789` Already in Use

- Another Gateway instance or stale process is holding port `18789`.
- Run `coreblow daemon status` and `coreblow daemon restart`, or start an isolated dev instance on port `19001` with `coreblow --dev gateway`.

### HTTP `401 Unauthorized` or WebSocket Close (`1008` / Auth Error)

- Verify `gateway.auth.mode` and `gateway.auth.token` (or `COREBLOW_GATEWAY_TOKEN`).
- On `/hooks/*` endpoints, move tokens out of query parameters (`?token=`) into `Authorization: Bearer <token>` or `X-CoreBlow-Token` headers.
- In the Web Control UI, verify `http://127.0.0.1:18789/?token=<token>` matches the running Gateway and clear stale device keys if switching instances.

### HTTP `403 Forbidden` (Missing Scope or Origin Blocked)

- Calling admin RPCs such as `config.apply` or `exec.approvals.set` requires `operator.admin` scope (`checkBrowserOrigin` also blocks untrusted browser origins on non-loopback hosts).
- Configure `gateway.controlUi.allowedOrigins` when serving behind a custom HTTPS domain, and set `gateway.trustedProxies` so proxy headers are trusted only from verified proxy hops.

### HTTP `503` on `/readyz`

- The Gateway is still initializing channels or draining on shutdown, or an external caller inspected `/ready` without Bearer auth. Check `coreblow logs --follow` for subsystem startup errors.

## Related Documentation

- [Gateway Debugging](/debug/gateway-debug)
- [Network Debugging](/debug/network-debug)
- [Gateway Authentication](/gateway/authentication-gw)
