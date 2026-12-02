---
title: "Proxy Configuration"
description: "Configure reverse proxies (Nginx, Caddy, Cloudflare), gateway.trustedProxies deny-by-default rules, WebSocket upgrades, and outbound HTTP proxies."
read_when:
  - Putting Nginx, Caddy, or Cloudflare Tunnel in front of Gateway port 18789
---

# Proxy Configuration

Run CoreBlow safely behind TLS-terminating reverse proxies or inside corporate environments that route outbound model traffic through an HTTP/HTTPS proxy.

## Inbound Reverse Proxy (`gateway.trustedProxies`)

By default, the CoreBlow Gateway denies trust to forwarded headers (`X-Forwarded-For`, `Forwarded`, `X-Real-IP`) to prevent IP spoofing and auth rate-limit bypasses. Always list your proxy IPs or CIDRs explicitly:

```json5
{
  gateway: {
    bind: "loopback",
    auth: {
      mode: "token",
      token: "${COREBLOW_GATEWAY_TOKEN}"
    },
    trustedProxies: ["127.0.0.1", "10.0.0.0/8"],
    controlUi: {
      allowedOrigins: ["https://coreblow.example.com"]
    }
  }
}
```

If using `"trusted-proxy"` auth mode, make sure your reverse proxy strips untrusted client identity headers before forwarding upstream.

## WebSocket & SSE Proxy Headers (Nginx Example)

Forward `Upgrade` and `Connection` headers for WebSocket control frames and disable proxy buffering so `/v1/chat/completions` and `/v1/responses` SSE streams flush immediately:

```nginx
location / {
  proxy_pass http://127.0.0.1:18789;
  proxy_http_version 1.1;
  proxy_set_header Upgrade $http_upgrade;
  proxy_set_header Connection "upgrade";
  proxy_set_header Host $host;
  proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  proxy_set_header X-Forwarded-Proto $scheme;
  proxy_buffering off;
  proxy_read_timeout 3600s;
}
```

## Outbound Environment Proxies

CoreBlow honors standard `HTTPS_PROXY`, `HTTP_PROXY`, and `NO_PROXY` environment variables for outbound provider calls while preserving loopback exclusions (`127.0.0.1,localhost,::1`) for local Ollama or Gateway RPCs.

## Related Documentation

- [Network & TLS](/user-guide/gateway/network-and-tls)
- [Gateway Deployment](/guides/deploy/production-checklist)
- [Gateway Authentication](/guides/security/authentication-and-rbac)
