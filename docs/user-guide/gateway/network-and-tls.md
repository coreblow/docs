---
title: "Network & TLS"
description: "Bind modes, default ports (19496 / 19001), Tailscale / SSH tunneling, and mDNS / CORS controls in CoreBlow."
read_when:
  - Configuring Gateway bind modes, Tailscale, and outbound network guards
---

# Network & TLS

CoreBlow uses a loopback-first networking posture: your Gateway serves HTTP and WebSocket control traffic locally on port `19496` unless you explicitly enable remote access, reverse-proxy TLS, or encrypted overlay tunnels.

## Bind Modes and Ports

| Setting | Default | Behavior |
| :--- | :--- | :--- |
| `gateway.port` | `19496` | Primary HTTP + WebSocket Gateway port (`19001` under `--dev`) |
| `gateway.bind` | `"loopback"` | Binds to `127.0.0.1` / `::1` (`"lan"`, `"tailnet"`, `"auto"`, or `"custom"` also supported with auth) |
| `gateway.controlUi.allowedOrigins` | Loopback origins | Explicit origin allowlist required when exposing the Web UI remotely |

Non-loopback binds (`lan`, `tailnet`, `custom`) require active `gateway.auth` credentials before startup proceeds.

## Encrypted Remote Access Options

1. **SSH Port Forwarding**: Keep `gateway.bind: "loopback"` and forward `ssh -N -L 19496:127.0.0.1:19496 user@gateway-host` cleanly with zero exposed ports.
2. **Tailscale (`tailnet` / Serve / Funnel)**: Bind privately inside your tailnet (`gateway.bind: "tailnet"`) or configure `gateway.tailscale` Serve mode with TLS certificates.
3. **Reverse Proxy TLS Termination**: Terminate HTTPS in Nginx, Caddy, or Cloudflare Tunnel and configure `gateway.trustedProxies` so Gateway rate limiting and WebSocket origin checks see verified client addresses.

## Outbound Safety Guards

CoreBlow enforces SSRF checks across web fetchers and A2A federation (`assertSafeA2aUrl`), blocking unauthorized private-network, link-local metadata, `.local`, and `.internal` requests.

## Related Documentation

- [Proxy Configuration](/user-guide/gateway/proxy-config)
- [Gateway Deployment](/guides/deploy/production-checklist)
- [Network Debugging](/guides/observability/profiling-and-resources)
