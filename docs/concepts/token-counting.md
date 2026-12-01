---
title: Token Counting & Prompt Caching
description: Token usage tracking, schema token estimation in Tool Search, prompt prefix cache stability, and usage.status telemetry in CoreBlow.
---

# Token Counting & Prompt Caching

CoreBlow monitors prompt, completion, and cache-read token consumption across every model adapter and optimizes context layout proactively to minimize spend and latency.

## Normalized Usage & Cost Telemetry

Providers report slightly different billing counters (such as Anthropic cache creation/read tokens vs. OpenAI cached prompt tokens). CoreBlow normalizes counts into unified `inputTokens`, `outputTokens`, and `cacheReadTokens` counters exposed via:

- `coreblow usage` CLI reports
- WebSocket `usage.status` and `usage.cost` RPCs (`Usage` Control UI tab)
- HTTP `/v1/chat/completions` normalized `usage` fields

## Structural Token Reduction Features

1. **Cache-Preserving 3-Bridge Tool Search (`estimateToolSchemaTokens`)**: Replaces massive upfront deferred tool JSON schemas (~`4` chars/token heuristic) with compact `tool_search`, `tool_describe`, and `tool_call` bridges (`~80%` schema token savings on tool-heavy deployments).
2. **Startup Snapshot Memory Stability**: Persists Cory writes immediately on disk without shifting static system prompt prefixes mid-session, keeping KV prompt caches warm across turns.

## Related Documentation

- [Function Calling & Tool Search](/concepts/function-calling)
- [Context Window Management](/concepts/context-window)
- [Metrics Format Reference](/reference/metrics-format)
