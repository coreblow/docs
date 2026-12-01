---
title: Gateway Webhooks & Inbound Hooks
description: Authenticated /hooks/wake, /hooks/agent, custom hook mappings, replay deduplication, and channel webhook callbacks.
---

# Gateway Webhooks & Inbound Hooks

CoreBlow Gateway accepts authenticated inbound webhook events under the configured hooks base path (default `/hooks`) to wake agents, dispatch isolated agent runs, or route custom webhook mappings.

## Built-In Hook Endpoints

| Endpoint | Method | Purpose |
| --- | --- | --- |
| `POST /hooks/wake` | `POST` | Enqueue a system wake trigger (`mode`: `"now"` \| `"next-heartbeat"`) |
| `POST /hooks/agent` | `POST` | Dispatch an agent turn with optional `agentId`, `sessionKey`, `deliver`, `channel`, and `model` |
| `POST /hooks/<mapping>` | `POST` | Apply user-defined `hooks.mappings` rules (for example, Gmail Pub/Sub events) |

## Security & Replay Protections

- **Header-Only Token Auth:** Authenticate with `Authorization: Bearer <hooksToken>` or `X-CoreBlow-Token: <hooksToken>`. Passing `?token=` in the URL query string is rejected with `400 Bad Request` to prevent token leakage in proxy/access logs.
- **Brute-Force Rate Limiting:** Failed hook auth attempts are throttled (`20` failures per `60 s` window per resolved client IP), returning `429 Too Many Requests` with `Retry-After`.
- **Idempotency Replay Cache:** Providing an idempotency key deduplicates repeated webhook deliveries (`runId` returned from bounded LRU cache).
- **External Content Wrapping:** Payloads arriving via `/hooks/*` are tagged with `externalContentSource` (`"webhook"` or `"gmail"`) so prompt-injection defenses apply consistently.

## Example

```bash
curl -sS -X POST http://127.0.0.1:18789/hooks/agent \
  -H "X-CoreBlow-Token: $COREBLOW_HOOKS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Inspect latest CI failure and post summary",
    "agentId": "ops",
    "wakeMode": "now"
  }'
```

## Related

- [Webhook Events Reference](/reference/webhook-events)
- [Webhook Format Reference](/reference/webhook-format)
- [coreblow webhooks](/cli/webhooks)
