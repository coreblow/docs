---
title: Provider Reliability & Quota Failover
description: Credential pool key rotation, HTTP 429 cooldowns, Daybreak 5h/24h quota-window failover, and local sovereign fallbacks in CoreBlow.
---

# Provider Reliability & Quota Failover

CoreBlow protects long-running Interactive TUI, channel, and CoreFlow autonomous runs from upstream provider outages and burst rate limits using multi-layer failover in `src/providers/`.

## Layer 1 — Multi-Key Credential Pool Rotation (`credential-pool.ts`)

Bind multiple API keys or OAuth profiles to a single provider:

- HTTP `429` or auth cooldown responses mark only the affected credential with bounded backoff (`cooldownUntilMs`) while traffic shifts seamlessly to healthy keys in the pool.
- Inspect live pool health safely (masked keys only via `maskApiKey`) through `GET /api/corehub/providers/pools` or `coreblow models status`.

## Layer 2 — Daybreak 5h/24h Quota-Window Failover (`decision-router.ts`)

When an entire provider exhausts its rolling 5h/24h token window (`UsageWindowGauge`), **Daybreak** promotes healthy fallbacks in strict order:

1. Configured `fallbackProviderId` / `fallbackModelId` (`agents.defaults.model.fallbacks`).
2. Local sovereign `ollama/<localModel>` (`local` runtime) when all cloud fallbacks are exhausted or in cooldown.
3. Sovereign edge `vllm/default` fallback so critical workflows degrade gracefully rather than dropping state.

## Layer 3 — Embedding Circuit Breaker (`embedding-circuit-breaker.ts`)

Vector retrieval monitors embedding timeouts separately and degrades cleanly to local SQLite `FTS5` / BM25 recall without interrupting active agent turns.

## Related Documentation

- [Adaptive Decision Router](/user-guide/providers-and-routing)
- [Routing Reference](/reference/routing-reference)
- [Provider Debugging](/getting-started/troubleshooting)
