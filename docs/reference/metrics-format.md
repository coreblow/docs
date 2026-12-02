---
title: Metrics Format Reference
description: Usage telemetry schemas returned by usage.status and usage.cost, OpenAI token usage normalization, and latency counters in CoreBlow.
---

# Metrics Format Reference

Track inference volume, token breakdown, cache efficiency, and estimated provider spend through CoreBlow's `usage.status` and `usage.cost` RPCs as well as normalized OpenAI HTTP responses.

## WebSocket `usage.status` & `usage.cost` Payloads

```json
{
  "windowDays": 30,
  "totals": {
    "requests": 148,
    "inputTokens": 412500,
    "outputTokens": 84200,
    "cacheReadTokens": 195000,
    "totalCostUsd": 2.14
  },
  "byModel": [
    {
      "model": "anthropic/claude-sonnet-4-6",
      "requests": 112,
      "totalTokens": 582000
    }
  ]
}
```

## HTTP OpenAI Response `usage` Object

Responses from `/v1/chat/completions` and `/v1/responses` normalize provider token counts into consistent integer fields (`prompt_tokens`, `completion_tokens`, `total_tokens`), making downstream gateway proxies and cost aggregators uniform across cloud and local Ollama backends.

## Related Documentation

- [Gateway Monitoring](/guides/observability/monitoring-and-health)
- [Analytics Web UI](/user-guide/web-control-ui)
- [Provider API](/api/provider-api)
