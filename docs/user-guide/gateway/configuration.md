---
title: Gateway Configuration, Binding & Rate Limits
description: Configure coreblow.json gateway bind modes, native port 18789 vs Docker port 3000, CORS, caching, scaling, and HTTP/WS rate limits.
read_when:
  - Editing gateway settings inside ~/.coreblow/coreblow.json
  - Configuring network bind modes, ports, CORS origins, caching, or rate limits
---

# Gateway Configuration, Binding & Rate Limits

Configure how the CoreBlow Gateway binds network interfaces, validates origins, caches responses, enforces rate limits, and scales across companion workers inside `~/.coreblow/coreblow.json` (JSON5, validated via `coreblow config validate`).

## Core `gateway` Configuration Block

```json5
{
  gateway: {
    bind: "loopback", // "loopback" | "lan" | "tailnet" | "auto"
    port: 18789,      // Host default 18789; docker-compose.yml overrides to 3000
    auth: {
      mode: "token",  // "token" | "trusted-proxy" | "none"
      token: { source: "env", provider: "default", id: "COREBLOW_GATEWAY_TOKEN" },
    },
    controlUi: {
      allowedOrigins: ["http://127.0.0.1:18789"],
    },
  },
}
```

## Bind Modes & Port Mapping (`18789` vs. `3000`)

- **`"loopback"` (Default):** Listens strictly on `127.0.0.1:18789` (`::1`). Safe for local CLI, Studio Desktop, SSH tunnels, Caddy/Nginx host proxies, and Tailscale Serve.
- **`"lan"`:** Listens on container/host interfaces; used inside `docker-compose.yml` (`--bind lan --port 3000`) so container port publishing (`127.0.0.1:3000:3000`) functions cleanly. Always require strong `gateway.auth` on LAN binds.
- **`"tailnet"`:** Binds exclusively to the private Tailscale interface IP.

## CORS, Control UI Origins & Rate Limiting

- **`gateway.controlUi.allowedOrigins`:** Explicitly lists authorized browser origins when fronting Control UI behind a custom HTTPS domain (`https://gw.example.com`).
- **Gateway Rate Limits & Cooldowns:** `ChannelSecurityGuard` enforces `30` messages/`60s` per external sender and `32 KiB` inbound payloads; HTTP routes enforce configurable per-route timeouts and body byte caps (such as `DEFAULT_WEBHOOK_MAX_BODY_BYTES`); provider auth pools automatically cool down HTTP `429` credentials.
- **Caching & Prompt Cache Tracing:** Prompt caching (`cacheReadTokens`) reduces repeat provider input token costs automatically on supported models; trace misses temporarily with `diagnostics.cacheTrace`.

## Scaling Guidance (`replicas: 1` Control Plane)

Keep **strictly one active Gateway writer** per `~/.coreblow` SQLite state directory. Scale compute workloads horizontally by offloading browser automation, heavy shell tools, or GPU workloads to paired **Node Hosts** (`coreblow nodes`) and isolated **Docker / `corebox` sandboxes**.

## Related Guides

- [Gateway Auth & Trusted Proxy Mode](/user-guide/gateway/trusted-proxy-auth)
- [Remote Access, Discovery & Tailscale](/user-guide/gateway/remote-and-tailscale)
- [Full Configuration Format](/reference/config-format)
