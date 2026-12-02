---
title: Auth Format Reference
description: HTTP Authorization Bearer headers, X-CoreBlow-Token webhooks, WebSocket v3 Ed25519 connect frames, and hello-ok auth payloads in CoreBlow.
---

# Auth Format Reference

Wire formats and header conventions accepted across CoreBlow HTTP APIs, inbound webhooks, and WebSocket JSON-RPC handshakes.

## HTTP Bearer & Webhook Authentication Headers

- **REST & OpenAI APIs (`/v1/*`, `/tools/invoke`, `/api/corehub/*`, `/a2a`)**:
  Send `Authorization: Bearer <COREBLOW_GATEWAY_TOKEN>`.
- **Hooks Ingress (`/hooks/wake`, `/hooks/agent`, `/hooks/<mapping>`)**:
  Send `Authorization: Bearer <COREBLOW_HOOKS_TOKEN>` or `X-CoreBlow-Token: <token>`. Query-string tokens (`?token=`) are explicitly rejected with `400 Bad Request`.

## WebSocket Signed `connect` Handshake (`v3`)

After opening the WebSocket, CoreBlow sends `connect.challenge` (`{ "nonce": "..." }`). The client replies with a `connect` frame carrying its Ed25519 device signature, role (`"operator"` or `"node"`), requested `scopes`, and shared auth secret:

```json
{
  "type": "req",
  "id": "conn-1",
  "method": "connect",
  "params": {
    "role": "operator",
    "scopes": ["operator.read", "operator.write"],
    "auth": { "token": "<gateway-token>" },
    "device": { "id": "<deviceId>", "publicKey": "<ed25519-pub>", "signature": "<sig>", "nonce": "<nonce>" }
  }
}
```

## Related Documentation

- [Authentication Architecture](/guides/security/authentication-and-rbac)
- [WebSocket API](/api/websocket-api)
- [Gateway Authentication](/guides/security/authentication-and-rbac)
