---
title: Connection & WebSocket Issues FAQ
description: Troubleshoot Gateway port 18789 connection refused, WebSocket close errors, reverse proxy upgrades, and Node Host disconnects
---

# Connection & WebSocket Issues FAQ

## Problem
Desktop, Control UI, `corechat`, or remote Node Hosts report `ECONNREFUSED`, failed WebSocket handshakes, or frequent disconnects.

## Solution
1. Confirm the Gateway is listening and healthy locally:
   ```bash
   coreblow gateway status
   coreblow doctor --net
   curl -sf http://127.0.0.1:18789/healthz
   ```
2. Confirm `COREBLOW_GATEWAY_TOKEN` matches between the Gateway server and connecting client.
3. If connecting through Nginx, Caddy, or a cloud load balancer, verify **WebSocket `Upgrade` / `Connection: upgrade`** headers and idle read timeouts (`>= 60s`) are forwarded.
4. Keep `gateway.bind` on `"loopback"` (`127.0.0.1`) for SSH/Tailscale Serve setups, or explicitly verify firewall rules before binding LAN/container interfaces.

## Prevention
Enable systemd user lingering (`loginctl enable-linger "$USER"`) or LaunchAgent supervision so the Gateway survives SSH disconnect/logout.

## Related Pages
- [Overview Debugging](/debug/overview-debug) — Gateway triage workflow
- [VPS Deployment](/vps) — TLS & WebSocket reverse proxy configuration
