---
title: Authentication Architecture
description: Gateway authentication modes (token, password, trusted-proxy, none), WebSocket Ed25519 challenge-response, and hook headers in CoreBlow.
---

# Authentication Architecture

Every inbound connection to the CoreBlow Gateway authenticates before accessing model inference, tool execution, or configuration surfaces.

## Supported Gateway Auth Modes (`gateway.auth.mode`)

- **`token` (Default recommended)**: Validates shared Bearer tokens (`COREBLOW_GATEWAY_TOKEN`) on HTTP endpoints and signed `connect` handshakes over WebSocket.
- **`password`**: Validates constant-time password hashes (`secret-equal.ts`) for interactive access.
- **`trusted-proxy`**: Delegates identity extraction strictly to verified reverse proxies matching `gateway.trustedProxies` CIDRs (deny-by-default otherwise).
- **`none` (Loopback only)**: Permitted strictly when `gateway.bind` stays on loopback (`127.0.0.1`); CoreBlow blocks startup if non-loopback binds lack explicit authentication.

## Multi-Layer Session & Hook Auth

1. **WebSocket `connect.challenge` -> `hello-ok`**: Browsers, CLI sessions, and Node Hosts sign v3 challenge nonces with Ed25519 device identities; Web Control UI strips `?token=` / `#token=` from URLs immediately on load via `history.replaceState`.
2. **Webhook Ingress (`/hooks/*`)**: Accepts header tokens only (`Authorization: Bearer` or `X-CoreBlow-Token`), rejecting `?token=` query params with HTTP `400`.
3. **Brute-Force Protection**: Sliding-window per-source auth rate limiters issue HTTP `429` + `Retry-After`.

## Related Documentation

- [Gateway Authentication](/gateway/authentication-gw)
- [Tokens & Signatures](/security/tokens)
- [Authorization & Scopes](/security/authorization)
