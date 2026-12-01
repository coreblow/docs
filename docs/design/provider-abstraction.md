---
title: Provider Abstraction Design
description: Internal design of ProviderRegistry, credential pools, streaming adapters, 6-tier Decision Router, and Daybreak failover in CoreBlow.
---

# Provider Abstraction Design

CoreBlow isolates vendor-specific wire protocols (Anthropic Messages, OpenAI Chat/Responses, Google Gemini, AWS Bedrock Converse/Mantle, Ollama REST) behind a normalized `ProviderRegistry` and pure DOP transforms (`src/providers/`).

## Normalized Adapter & Streaming Contract

Every model adapter implements unified streaming chunks (`dop-openai-stream.ts`), tool-use delta assembly, usage token accounting (`inputTokens`, `outputTokens`, `cacheReadTokens`), and structured error taxonomy:

- **Credential Pooling (`credential-pool.ts` & `key-rotation.ts`)**: Decouples API key selection from inference adapters so HTTP `429` cooldowns rotate profiles cleanly without aborting turns.
- **Usage Windows (`UsageWindowGauge`)**: Feeds real-time 5h/24h quota gauges into `decision-router.ts` (`resolveAdaptiveModelRoute`).

## Unconfigured Clean State & Daybreak Sovereign Fallback

When no provider credentials exist (`DefaultModelReadiness`), CoreBlow avoids silent errors or hidden vendor lock-in by returning `activeModel: null` alongside `ACTIONABLE_MODEL_GUIDANCE`. Once configured, Daybreak ensures transient cloud exhaustion falls back deterministically to `fallbackProviderId` -> local `ollama` -> sovereign edge `vllm/default`.

## Related Documentation

- [Providers Concept](/concepts/providers)
- [Adaptive Decision Router](/concepts/routing)
- [Provider API Reference](/reference/provider-api)
