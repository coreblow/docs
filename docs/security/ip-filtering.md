---
title: IP Filtering, Trusted Proxies & SSRF Guards
description: Loopback-first binding, deny-by-default gateway.trustedProxies CIDR allowlists, and outbound A2A/web SSRF blocking in CoreBlow.
---

# IP Filtering, Trusted Proxies & SSRF Guards

CoreBlow enforces network filtering on both **inbound** Gateway traffic (loopback-first binding + `trustedProxies`) and **outbound** HTTP/A2A requests (SSRF prevention).

## Inbound Filtering & `gateway.trustedProxies`

- **Loopback default**: By default the Gateway listens only on `127.0.0.1` / `::1`, refusing external network connections entirely.
- **Deny-by-default proxy headers**: Forwarded IP headers (`X-Forwarded-For`, `Forwarded`, `X-Real-IP`) are ignored unless the immediate socket IP matches `gateway.trustedProxies`:

```json5
{
  gateway: {
    bind: "lan",
    auth: { mode: "token", token: "${COREBLOW_GATEWAY_TOKEN}" },
    trustedProxies: ["127.0.0.1", "10.0.0.0/8"]
  }
}
```

## Outbound SSRF Protection (`assertSafeA2aUrl` & Web Fetch)

To prevent untrusted prompts from probing internal metadata endpoints or private LAN hosts (`ASI01` / `ASI08`), outbound A2A and web fetch tools enforce DNS/IP checks blocking:

- Plain `http://` schemes on non-test federation targets.
- Loopback (`127.0.0.0/8`, `::1`), link-local / cloud metadata (`169.254.0.0/16`), RFC1918 private subnets (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), IPv6 ULA (`fc00::/7`), `.local`, and `.internal` hostnames.

## Related Documentation

- [Network & TLS](/network)
- [Proxy Configuration](/proxy-config)
- [TLS Configuration](/security/tls)
