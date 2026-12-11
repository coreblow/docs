---
title: Network Hardening, Proxies, CORS, CSP, and Rate Limits
description: Loopback-first binding, gateway.trustedProxies CIDR allowlists, CORS/CSWSH origin checks, CSP/security headers, outbound SSRF guards, and sliding-window rate limits.
read_when:
  - Exposing CoreBlow behind Nginx, Caddy, Cloudflare Tunnel, or Tailscale Serve
  - Configuring allowedOrigins, trustedProxies, TLS pinning, and SSRF protection
  - Tuning brute-force rate limiters and HTTP payload bounds
---

# Network Hardening, Proxies, CORS, CSP, and Rate Limits

CoreBlow hardens both **inbound** HTTP/WebSocket ingress and **outbound** HTTP/A2A fetches across local workstations and remote deployments.

## Loopback-First Binding & TLS Patterns

Unencrypted HTTP/WebSocket traffic binds to `127.0.0.1:19496` (`::1`) by default. Choose one of three encrypted patterns for off-machine access:

1. **SSH Local Port Forward**: Keep `gateway.bind: "loopback"` and connect via `ssh -N -L 19496:127.0.0.1:19496 user@gateway-host`.
2. **Tailscale Serve / Tailnet**: Use `gateway.bind: "tailnet"` or `tailscale.mode: "serve"` with automatic Tailscale TLS certs.
3. **Edge TLS Reverse Proxy**: Terminate TLS `1.2`/`1.3` at Caddy/Nginx/Cloudflare in front of loopback, enable WebSocket upgrades, and set `gateway.trustedProxies` to explicit proxy IPs/CIDRs (`["127.0.0.1", "10.0.0.0/8"]`). Untrusted proxy headers (`X-Forwarded-For`, `Forwarded`, `X-Real-IP`) are ignored by default.

Paired remote Node Hosts support SHA-256 certificate pinning cleanly via `coreblow node run --tls --tls-fingerprint <sha256>`.

## Browser Origin (CORS/CSWSH) & Security Headers (CSP)

- **`checkBrowserOrigin` (`src/gateway/origin-check.ts`)**: Rejects cross-origin requests and WebSocket upgrades with `403 Forbidden` unless the `Origin` matches loopback, `gateway.controlUi.allowedOrigins`, or one of two local-only packaged Desktop origin classes—both accepted **strictly when `isLocalClient: true`** so remote CSRF protection remains intact:
  - **`local-file` (Canonical Electron Desktop)**: Accepts `Origin: null`, `file://`, and `file:///...` from packaged Electron shells loading local `dist/index.html` assets.
  - **`local-tauri` (Parallel Tauri 2.0 PoC Desktop)**: Accepts `tauri://localhost` (macOS WKWebView / Linux WebKitGTK) and `http://tauri.localhost` / `https://tauri.localhost` (Windows WebView2). Non-local clients presenting a Tauri origin are rejected with `origin not allowed`.
- **Desktop Renderer CSP (`apps/desktop/index.html`)**: Keeps `default-src 'self' tauri:` and `script-src 'self' tauri:` strict while allowing `tauri:`, `ipc:`, `http://ipc.localhost`, loopback sockets, and configured remote Gateway endpoints in `connect-src`.
- **Authenticated CoreHub & Cory Routes (`src/gateway/microkernel-services.ts`)**: Sensitive read and mutation endpoints (`/api/corehub/auth/*`, `/api/corehub/providers/pools`, `/api/corehub/sessions*`, `/api/corehub/nodes`, `/api/nodes`, `/api/corehub/checkpoints`, `/api/corehub/mcp/servers`, `/api/corehub/pairing`, `/api/corehub/channels`, `/api/corehub/config`, and all `/api/cory/*` routes) enforce scoped Gateway authentication (`operator.read` / `operator.admin`) and browser `Origin` validation without wildcard `*` CORS. `OPTIONS` preflights reflect only validated origins with `Vary: Origin`, and credential/channel state files (`.env` and `channels/config.json`) persist atomically with `0600` permissions.
- **Hardened HTTP Headers (`src/gateway/http-common.ts` & `control-ui.ts`)**: Enforces `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, `X-Frame-Options: DENY`, and a strict self-hosted `Content-Security-Policy` (`frame-ancestors 'none'`, zero external script CDNs).

## Outbound SSRF Protection (`assertSafeA2aUrl`, `validateProviderDiscoveryUrl`, `web_fetch`)

Outbound web-fetch, provider discovery, and A2A federation paths enforce scheme and address guards (`ASI01` / `ASI08`):

- Non-HTTPS URLs on remote A2A federation endpoints; non-`http:`/`https:` schemes or embedded `user:pass@` URL credentials on `/api/corehub/auth/models/discover`, `/api/corehub/auth/credentials`, and `web_fetch`.
- Cloud metadata and link-local ranges (`169.254.0.0/16`, `0.0.0.0/8`, `100.100.100.200`, `[::ffff:169.254.*]`, `fe80::/10`, `fd00:ec2::254`, `metadata.google.internal`, `metadata.goog`) are blocked unconditionally—including across HTTP `301`/`302`/`307`/`308` redirects (`redirect: "manual"` with per-hop re-validation).
- Loopback (`127.0.0.0/8`, `::1`), RFC1918 subnets (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), IPv6 ULA (`fc00::/7`), `.local`, and `.internal` are blocked on A2A federation and by default on `web_fetch` (`browserPrivateUrlGuard`, configurable in Desktop Settings), while local provider discovery continues permitting loopback Ollama and local proxies.

## Transport Rate Limiters & Payload Quotas

- **Auth & Pre-Auth Limits**: Sliding-window per-IP lockouts return `429 Too Many Requests` + `Retry-After` on failed tokens, while `attachGatewayUpgradeHandler` bounds concurrent unauthenticated WebSocket handshakes.
- **Endpoint Quotas**: `/hooks/*` throttles at `20` requests/`60 s`; `/v1/chat/completions` & `/v1/responses` cap at `20 MB` (`8` images max); `/tools/invoke` caps at `2 MB`; `/a2a` caps at `256 KB` (`1000` tasks max); `execute_code` caps at `50` RPC calls and `300s` timeout.

## Related Documentation

- [Gateway Remote & Tailscale Setup](/user-guide/gateway/remote-and-tailscale)
- [Trusted Proxy Authentication](/user-guide/gateway/trusted-proxy-auth)
- [Gateway HTTP & OpenAI API](/user-guide/gateway/http-and-openai-api)
