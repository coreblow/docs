---
title: CORS & Browser Origin Protection
description: checkBrowserOrigin validation, gateway.controlUi.allowedOrigins allowlists, and cross-origin protections on CoreBlow HTTP/WebSocket endpoints.
---

# CORS & Browser Origin Protection

CoreBlow prevents cross-site WebSocket hijacking (CSWSH) and unauthorized browser requests by validating `Origin` headers explicitly at both HTTP dispatch and WebSocket upgrade time.

## Browser Origin Enforcement (`checkBrowserOrigin`)

Every browser-initiated connection to ports `18789` or `--dev` `19001` is validated against loopback origins or configured `gateway.controlUi.allowedOrigins`:

```json5
{
  gateway: {
    bind: "lan",
    auth: {
      mode: "token",
      token: "${COREBLOW_GATEWAY_TOKEN}"
    },
    controlUi: {
      allowedOrigins: ["https://control.example.com"]
    }
  }
}
```

Unrecognized browser origins receive `403 Forbidden`, preventing malicious third-party websites opened in another tab from driving your local Gateway RPCs or inspecting session state.

## Additional Boundary Defenses

Combined with `X-Frame-Options: DENY`, WebSocket challenge nonces signed by client Ed25519 keys, and immediate URL token stripping (`history.replaceState`), CoreBlow blocks clickjacking and origin-spoofing attacks even on developer workstations.

## Related Documentation

- [Content Security Policy (CSP)](/security/csp)
- [Gateway Authentication](/gateway/authentication-gw)
- [Proxy Configuration](/proxy-config)
