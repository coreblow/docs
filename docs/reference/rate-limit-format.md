---
title: Rate Limit Format Reference
description: HTTP 429 response body format, Retry-After header semantics, and WebSocket policy limit fields in the CoreBlow Gateway.
---

# Rate Limit Format Reference

When request rate, payload size, or pre-auth connection budgets are exceeded, the CoreBlow Gateway returns structured machine-readable error responses.

## HTTP `429 Too Many Requests` Format

`sendRateLimited` emits standard `Retry-After` headers in integer seconds alongside a JSON error envelope:

```http
HTTP/1.1 429 Too Many Requests
Content-Type: application/json; charset=utf-8
Retry-After: 45

{
  "error": {
    "type": "rate_limit_error",
    "message": "Too many failed authentication attempts. Retry after 45s."
  }
}
```

## WebSocket `hello-ok` Policy Object

Negotiated session framing thresholds appear immediately in `hello-ok.payload.policy`:

```json
{
  "maxPayload": 1048576,
  "maxBufferedBytes": 4194304,
  "tickIntervalMs": 15000
}
```

Clients exceeding `maxPayload` receive a WebSocket close/error frame before full JSON deserialization executes.

## Related Documentation

- [Gateway Rate Limiting](/guides/security/network-hardening)
- [Rate Limits Reference](/reference/rate-limits-reference)
- [HTTP Status Codes](/reference/status-codes)
