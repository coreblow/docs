---
title: Error Format Reference
description: Canonical JSON error envelopes for Gateway REST, OpenAI-compatible HTTP, A2A JSON-RPC 2.0, and WebSocket RPC responses in CoreBlow.
---

# Error Format Reference

CoreBlow normalizes error payloads cleanly across HTTP REST endpoints, WebSocket JSON-RPC frames, and A2A handlers while passing emitted messages through `SecretRedactor` so credentials never leak in stack traces or detail strings.

## WebSocket JSON-RPC Error Frame

Failed RPC calls set `"ok": false` on the matching request `id`:

```json
{
  "type": "res",
  "id": "req_01J...",
  "ok": false,
  "error": {
    "code": "FORBIDDEN",
    "message": "Missing required scope: operator.admin",
    "details": {
      "method": "config.apply"
    }
  }
}
```

## HTTP REST & OpenAI Error Envelope

HTTP handlers in `http-common.ts` and `openai-http.ts` emit standard JSON `{ "error": { "type", "message" } }` bodies with `Content-Type: application/json; charset=utf-8` (and `Retry-After` on HTTP `429`).

## A2A JSON-RPC 2.0 Error Envelope (`POST /a2a`)

```json
{
  "jsonrpc": "2.0",
  "id": "task-1",
  "error": {
    "code": -32602,
    "message": "Invalid A2A task parameters"
  }
}
```

## Related Documentation

- [Security & Execution Error Codes](/reference/error-codes)
- [HTTP Status Codes](/reference/status-codes)
- [Response Format Reference](/reference/response-format)
