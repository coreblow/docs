---
title: "Webhook Events & Request Envelope Format"
description: "Required webhook headers (X-CoreBlow-Token / Bearer), rejected ?token= query rules, /hooks/wake & /hooks/agent body schemas, and hooks.mappings."
read_when:
  - Formatting inbound webhook requests to /hooks/wake, /hooks/agent, or custom routes
---

# Webhook Events & Request Envelope Format

Required webhook headers (X-CoreBlow-Token / Bearer), rejected ?token= query rules, /hooks/wake & /hooks/agent body schemas, and hooks.mappings.

## Webhook Events

Configure CoreBlow webhooks under `hooks.*` to accept signed HTTP POST events from CI systems, ticketing platforms, monitoring alerts, and home automation controllers.

### Built-In Hook Actions

- **`POST /hooks/wake`**: Enqueues a lightweight wake signal or system event on the target Gateway agent without running a full custom mapping template.
- **`POST /hooks/agent`**: Starts an agent run in an isolated `sessionKey` (or configured target) with optional outbound delivery (`deliver: true`, `channel`, `to`).
- **`POST /hooks/<mapping>`**: Evaluates declarative `hooks.mappings` rules in config order, extracting JSON payload fields into agent prompt templates.

### Example Hook Mapping Configuration

```json5
{
  hooks: {
    enabled: true,
    token: "${COREBLOW_HOOKS_TOKEN}",
    mappings: [
      {
        match: { path: "alerts" },
        action: "agent",
        sessionKey: "hook:alerts",
        deliver: false
      }
    ]
  }
}
```

### Replay & Flood Protection

`createHooksRequestHandler` enforces header-only tokens (rejecting `?token=` with `400`), throttles callers at `20` requests per `60` seconds (`429`), and deduplicates repeated delivery identifiers automatically.

## Webhook Format Reference

Specification for inbound HTTP requests sent to `/hooks/wake`, `/hooks/agent`, and custom `/hooks/<mapping>` routes on the CoreBlow Gateway.

### Required Headers & Authentication Rules

- `Content-Type: application/json`
- `Authorization: Bearer <token>` or `X-CoreBlow-Token: <token>` matching `hooks.token`.
- **Forbidden**: Never pass `?token=` in the URL query string; `createHooksRequestHandler` explicitly rejects query-string tokens with HTTP `400 Bad Request`.

### Request Body Schema (`/hooks/agent`)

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

### Success and Error Responses

- `200 OK` / `202 Accepted`: Webhook validated and dispatched (`{ "ok": true, "runId": "..." }`).
- `400 Bad Request`: Invalid JSON payload or `?token=` query parameter detected.
- `401 Unauthorized`: Invalid or missing `Authorization` / `X-CoreBlow-Token` header.
- `429 Too Many Requests`: Exceeded `20` requests per `60` seconds per source.

## Related Documentation

- [Webhooks & Gmail Pub/Sub](/guides/automation/webhooks)
- [Formats Reference Index](/reference/formats)
