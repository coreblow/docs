---
title: Webhook Events
description: Inbound /hooks/wake and /hooks/agent triggers, mapping transformations, and replay protection in CoreBlow.
---

# Webhook Events

Configure CoreBlow webhooks under `hooks.*` to accept signed HTTP POST events from CI systems, ticketing platforms, monitoring alerts, and home automation controllers.

## Built-In Hook Actions

- **`POST /hooks/wake`**: Enqueues a lightweight wake signal or system event on the target Gateway agent without running a full custom mapping template.
- **`POST /hooks/agent`**: Starts an agent run in an isolated `sessionKey` (or configured target) with optional outbound delivery (`deliver: true`, `channel`, `to`).
- **`POST /hooks/<mapping>`**: Evaluates declarative `hooks.mappings` rules in config order, extracting JSON payload fields into agent prompt templates.

## Example Hook Mapping Configuration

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

## Replay & Flood Protection

`createHooksRequestHandler` enforces header-only tokens (rejecting `?token=` with `400`), throttles callers at `20` requests per `60` seconds (`429`), and deduplicates repeated delivery identifiers automatically.

## Related Documentation

- [Gateway Webhooks](/guides/automation/webhooks)
- [Webhook Format Reference](/reference/webhook-format)
- [Gateway Routing Rules](/user-guide/gateway/http-and-openai-api)
