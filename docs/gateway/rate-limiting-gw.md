---
title: Gateway Rate Limiting
description: Authentication backoff, webhook throttling, pre-auth WebSocket budgets, and HTTP body size caps in the CoreBlow Gateway.
---

# Gateway Rate Limiting

The CoreBlow Gateway enforces layered rate limits, sliding-window lockouts, and payload size guards at the transport boundary to protect local models, API keys, and daemon availability.

## Authentication Rate Limiter

Repeated authentication failures trigger automatic per-source throttling across both HTTP endpoints and WebSocket handshakes:

- Failed `Authorization` headers or invalid WebSocket `connect` tokens increment a sliding-window counter.
- Exceeding the failure threshold returns HTTP `429 Too Many Requests` with a `Retry-After` header (or closes the WebSocket with an explicit rate-limit code).
- Loopback diagnostic requests and valid trusted-proxy headers can be scoped separately so reverse proxies cannot mask abusive remote IPs.

## Webhook & Endpoint Throttling

- **Webhook endpoints (`/hooks/*`)**: Bounded to `20` requests per `60` seconds per source window with automatic replay deduplication.
- **OpenAI HTTP API (`/v1/chat/completions`, `/v1/responses`)**: Enforces a `20 MB` maximum JSON body cap (`DEFAULT_OPENAI_CHAT_COMPLETIONS_BODY_BYTES`), maximum `8` image parts per request (`DEFAULT_OPENAI_MAX_IMAGE_PARTS`), and `20 MB` total decoded image bytes (`DEFAULT_OPENAI_MAX_TOTAL_IMAGE_BYTES`).
- **Tool invocation (`POST /tools/invoke`)**: Enforces a `2 MB` payload ceiling.
- **A2A JSON-RPC (`POST /a2a`)**: Enforces a `256 KB` request limit and caps tracked task history via `A2ATaskStore` (`maxTasks = 1000` by default).

## Pre-Auth WebSocket Connection Budget

`attachGatewayUpgradeHandler` tracks concurrent unauthenticated WebSocket upgrades and rejects floods before JSON-RPC state is allocated. Once authenticated via `hello-ok`, the server returns negotiated framing limits in `policy`:

```json
{
  "policy": {
    "maxPayload": 1048576,
    "maxBufferedBytes": 4194304,
    "tickIntervalMs": 15000
  }
}
```

## Related Documentation

- [Rate Limit Format](/reference/rate-limit-format)
- [Rate Limits Reference](/reference/rate-limits-reference)
- [Gateway Authentication](/gateway/authentication-gw)
