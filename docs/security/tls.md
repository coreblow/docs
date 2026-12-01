---
title: TLS Configuration & Remote Transport
description: Securing non-loopback CoreBlow Gateways and paired Node Hosts with SSH tunnels, Tailscale Serve, reverse proxies, and TLS fingerprint pinning.
---

# TLS Configuration & Remote Transport

CoreBlow keeps unencrypted HTTP/WebSocket traffic strictly on loopback (`127.0.0.1:18789`) by default and relies on SSH tunnels, Tailscale encrypted overlays, or TLS reverse proxies whenever traffic traverses a network.

## Recommended Transport Patterns

1. **Loopback + SSH Port Forwarding** (Zero exposed ports):
   Keep `gateway.bind: "loopback"` and open `ssh -N -L 18789:127.0.0.1:18789 user@gateway-host`.
2. **Tailscale Serve / Tailnet**:
   Bind to `"tailnet"` or configure Tailscale Serve with automatic HTTPS certificates and verified tailnet peer identity.
3. **Reverse Proxy TLS Termination (Nginx / Caddy / Cloudflare)**:
   Terminate TLS 1.2/1.3 at the edge proxy and forward WebSockets over loopback while configuring `gateway.trustedProxies` and `gateway.controlUi.allowedOrigins`.

## Pinning Gateway TLS Fingerprints on Node Hosts

Remote Node Hosts (`coreblow node run`) support explicit TLS and SHA-256 certificate fingerprint pinning to prevent man-in-the-middle interception across self-signed or private PKI links:

```bash
coreblow node run --host gateway.example.com --port 443 --tls --tls-fingerprint <sha256>
```

## Related Documentation

- [Network & TLS](/network)
- [Proxy Configuration](/proxy-config)
- [Plugin & Custom Node Capabilities](/nodes/custom-nodes)
