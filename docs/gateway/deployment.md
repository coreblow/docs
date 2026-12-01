---
title: Gateway Deployment
description: Run and supervise the CoreBlow Gateway across local loopback, macOS launchd, Linux systemd, Docker, and reverse proxies.
---

# Gateway Deployment

Deploy the CoreBlow Gateway as a long-running background service that keeps WebSocket clients, Control UI sessions, channel bridges, and scheduled CoreFlow jobs online across restarts.

## Local Daemon Supervision

Install and manage the native user service with the CoreBlow CLI:

```bash
# Start the Gateway in the foreground for local testing
coreblow gateway --port 18789

# Manage background daemon lifecycle
coreblow daemon start
coreblow daemon status
coreblow daemon restart
```

On macOS and Linux workstations, `coreblow daemon` writes platform service units (`launchd` agents or `systemd` user units) and routes logs under `~/.coreblow/logs/`.

## Container and Reverse Proxy Deployment

When deploying behind a reverse proxy or inside a container:

1. Bind the Gateway explicitly (`gateway.bind: "lan"` or `"custom"` with `gateway.customBindHost`) instead of leaving `loopback`.
2. Enforce gateway authentication (`token`, `password`, or `trusted-proxy`) — CoreBlow refuses unauthenticated non-loopback binds at startup.
3. Configure `gateway.trustedProxies` so forwarded client IP headers are only accepted from verified proxy addresses.

```json5
{
  gateway: {
    port: 18789,
    bind: "lan",
    auth: {
      mode: "token",
      token: "${COREBLOW_GATEWAY_TOKEN}"
    },
    trustedProxies: ["127.0.0.1", "10.0.0.0/8"]
  }
}
```

## Health and Readiness Probes

Load balancers and orchestrators can poll unauthenticated liveness/readiness routes:

- `GET /health` and `GET /healthz`: returns process health (`200 OK`).
- `GET /ready` and `GET /readyz`: returns Gateway readiness (`200 OK` when ready, `503` while initializing or draining). Detailed subsystem readiness data requires local loopback origin or valid `Authorization: Bearer <token>` credentials.

## Related Documentation

- [Gateway Overview](/gateway/overview)
- [Gateway Authentication](/gateway/authentication-gw)
- [Network & TLS](/network)
