---
title: Network Debugging
description: Diagnose DNS resolution, loopback vs. LAN bindings, TLS termination, trustedProxies, and SSRF policy blocks in CoreBlow.
---

# Network Debugging

Troubleshoot socket reachability, reverse-proxy forwarding, origin rejections, and outbound SSRF protections across CoreBlow Gateways and paired companion nodes.

## Network Diagnostic CLI (`coreblow doctor --net`)

Run the dedicated network diagnostic mode to verify port binding, DNS resolution, proxy variables, and local provider endpoints:

```bash
# Run full connectivity and socket checks
coreblow doctor --net

# Verify health and readiness HTTP endpoints locally
curl -i http://127.0.0.1:18789/healthz
curl -i -H "Authorization: Bearer $COREBLOW_GATEWAY_TOKEN" http://127.0.0.1:18789/readyz
```

## Common Network Failure Signatures

- **Unauthenticated non-loopback bind blocked**: CoreBlow refuses `gateway.bind: "lan"` or `"custom"` unless `gateway.auth.mode` is set to `"token"`, `"password"`, or `"trusted-proxy"`.
- **WebSocket `403` / Browser origin mismatch**: Non-loopback browsers must match `gateway.controlUi.allowedOrigins` (`checkBrowserOrigin`).
- **Reverse-proxy client IP mismatch**: Forwarded headers (`X-Forwarded-For`) are ignored unless the proxy's source IP matches `gateway.trustedProxies`.
- **Outbound A2A / tool SSRF guard (`assertSafeA2aUrl`)**: Outbound federation and web tools block plain HTTP on non-test hosts as well as loopback, `.local`, `.internal`, and private IPv4/IPv6 CIDR targets unless explicitly allowed.

## Related Documentation

- [Network & TLS](/network)
- [Proxy Configuration](/proxy-config)
- [Gateway Troubleshooting](/gateway/troubleshooting)
