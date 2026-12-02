---
title: Webhook Format Reference
description: HTTP request headers, JSON body fields, replay headers, and response codes for CoreBlow /hooks/* endpoints.
---

# Webhook Format Reference

Specification for inbound HTTP requests sent to `/hooks/wake`, `/hooks/agent`, and custom `/hooks/<mapping>` routes on the CoreBlow Gateway.

## Required Headers & Authentication Rules

- `Content-Type: application/json`
- `Authorization: Bearer <token>` or `X-CoreBlow-Token: <token>` matching `hooks.token`.
- **Forbidden**: Never pass `?token=` in the URL query string; `createHooksRequestHandler` explicitly rejects query-string tokens with HTTP `400 Bad Request`.

## Request Body Schema (`/hooks/agent`)

```json
{
  "message": "CI build #418 failed on main. Summarize test errors.",
  "name": "ci-watcher",
  "agentId": "default",
  "sessionKey": "hook:ci:418",
  "deliver": true,
  "channel": "slack",
  "to": "#ops-alerts"
}
```

## Success and Error Responses

- `200 OK` / `202 Accepted`: Webhook validated and dispatched (`{ "ok": true, "runId": "..." }`).
- `400 Bad Request`: Invalid JSON payload or `?token=` query parameter detected.
- `401 Unauthorized`: Invalid or missing `Authorization` / `X-CoreBlow-Token` header.
- `429 Too Many Requests`: Exceeded `20` requests per `60` seconds per source.

## Related Documentation

- [Webhook Events](/reference/webhook-events)
- [Gateway Webhooks](/guides/automation/webhooks)
- [HTTP Status Codes](/reference/status-codes)
