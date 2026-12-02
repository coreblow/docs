---
title: Remote Access, Bonjour Discovery & Tailscale
description: Access your CoreBlow Gateway securely from remote laptops and mobile clients via Tailscale Serve/Funnel, SSH tunnels, and Bonjour mDNS discovery.
read_when:
  - Connecting Studio Desktop, Android, or CoreChat to a remote VPS/home Gateway
  - Configuring Tailscale Serve/Funnel or troubleshooting Bonjour discovery
---

# Remote Access, Bonjour Discovery & Tailscale

Access your CoreBlow Control UI, WebSocket JSON-RPC (`18789`), and companion nodes remotely **without exposing raw unencrypted Gateway ports to the public internet**.

## Option 1: Tailscale Integration (`serve` / `funnel` / `tailnet`)

CoreBlow integrates natively with **Tailscale** (`src/infra/tailscale.ts`, `src/gateway/credential-planner.ts`):

| Tailscale Mode | Visibility | Recommended Use Case |
| --- | --- | --- |
| **`serve`** | Private to your authenticated Tailscale tailnet (`https://<host>.<tailnet>.ts.net`) | Remote Web Control UI, Studio Desktop, Android app, CoreChat, Node Hosts |
| **`funnel`** | Public HTTPS ingress via Tailscale Edge into loopback Gateway | Receiving public webhooks (`telegram`, `slack`, `msteams`, `voice-call`) securely on home hardware without opening router ports |

Configure via `coreblow onboard` (`--tailscale serve`) or `coreblow.json`:

```json5
{
  gateway: {
    bind: "loopback",
    tailscale: {
      mode: "serve", // "off" | "serve" | "funnel"
    },
  },
}
```

## Option 2: SSH Tunnel (Zero Inbound Firewall Ports)

Forward remote port `18789` cleanly to your workstation while keeping `gateway.bind: "loopback"` on the server:

```bash
ssh -N -L 18789:127.0.0.1:18789 user@gateway-host
```

Then open `http://127.0.0.1:18789` or launch `coreblow tui` locally as if the Gateway were running on your laptop.

## Option 3: Reverse Proxy (Caddy / Nginx)

Terminate TLS on port `443/tcp` using Caddy or Nginx forwarding HTTP and WebSocket `Upgrade` headers to `127.0.0.1:18789`. Remember to list your custom HTTPS origin in `gateway.controlUi.allowedOrigins` and configure `trustedProxies` if using proxy-injected identity headers.

## Bonjour / mDNS Local Network Discovery

On trusted local LANs, `bonjour-discovery` (`src/infra/bonjour-discovery.ts` registered at Layer 1 in `src/gateway/gateway-services.ts`) advertises local Gateway presence over mDNS so companion clients (`apps/desktop/`, `apps/android/`, `corebar`) can discover nearby Gateways effortlessly. On headless servers or locked-down containers without multicast mDNS daemons, Gateway logs `bonjour: mdns unavailable` cleanly and continues operating normally over explicit host/URL connections.

## Related Guides

- [Gateway Auth & Trusted Proxy Mode](/user-guide/gateway/trusted-proxy-auth)
- [VPS & Self-Hosted Production Checklist](/guides/deploy/production-checklist)
- [Network Config Overview](/user-guide/gateway/network-and-tls) · [Proxy Configuration](/user-guide/gateway/proxy-config)
