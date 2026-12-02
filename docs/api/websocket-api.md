---
title: WebSocket API
description: Control-plane WebSocket JSON-RPC handshake (connect.challenge, hello-ok), Ed25519 device signing, scopes, and full method catalog.
---

# WebSocket API

CoreBlow's primary control-plane protocol is a typed WebSocket JSON-RPC stream on `ws://127.0.0.1:18789` (or `wss://` behind TLS). Every CLI command, Web Control UI tab, companion app, and paired device node communicates over this socket.

## Connection Handshake (`connect.challenge` -> `hello-ok`)

1. Client opens the WebSocket connection (protected by `attachGatewayUpgradeHandler` pre-auth limits and `checkBrowserOrigin`).
2. Gateway immediately sends `{ type: "event", event: "connect.challenge", payload: { nonce } }`.
3. Client responds with a `connect` request signing the v3 challenge payload using its Ed25519 device key (`coreblow.control.device.ed25519.v1` in Web UI) alongside shared `token` or `password` credentials and requested `scopes`.
4. Upon validation, Gateway returns `{ type: "res", ok: true, payload: { type: "hello-ok", protocol, server, features, snapshot, canvasHostUrl, auth, policy } }`.

`features.methods` and `features.events` enumerate live server RPC methods (`BASE_METHODS`) and event streams (`GATEWAY_EVENTS`) available on the session.

## Frame Types & Core Scopes

- **Request (`req`)**: `{ type: "req", id, method, params }`
- **Response (`res`)**: `{ type: "res", id, ok, payload | error }`
- **Event (`event`)**: `{ type: "event", event, payload, seq }`

Authorization enforces strict least-privilege scopes (`METHOD_SCOPE_GROUPS`):

- `operator.read`: `health`, `status`, `models.list`, `commands.list`, `chat.history`, `sessions.list`, `goals.list/get`, `kanban.list`, `workspace.files`, `workspace.read`, `logs.tail`, `usage.status`.
- `operator.write`: `agent`, `send`, `chat.send`, `chat.abort`, `goals.set/wait/cancel`, `kanban.create/claim/update/complete`, `sessions.create/send/steer/abort`.
- `operator.admin`: `config.*`, `secrets.*`, `exec.approvals.*`, `cron.*`, `agents.*`, `sessions.patch/reset/delete/compact`, `wizard.*`, `update.*`.
- `operator.approvals` / `operator.pairing`: Approval resolution and node/device pairing workflows.

Unclassified RPC methods default to deny (`403` missing-scope error).

## Related Documentation

- [Event Format Reference](/reference/event-format)
- [Gateway Authentication](/guides/security/authentication-and-rbac)
- [CoreBlow API Reference](/api-reference)
