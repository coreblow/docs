---
title: Groq Provider
description: Configure ultra-fast Groq inference (llama-3.3-70b-versatile) via GROQ_API_KEY and fast/decision tier defaults in CoreBlow.
---

# Groq Provider

Connect CoreBlow to **Groq** (`extensions/groq`, `src/providers/groq.ts`) for sub-second LPU token throughput on `fast` classification, summarization, and `decision` routing turns.

## Setup (`GROQ_API_KEY`)

Export `GROQ_API_KEY` or bind it via `coreblow onboard`:

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "groq/llama-3.3-70b-versatile",
        fallbacks: ["openai/gpt-4o-mini"]
      }
    }
  }
}
```

## Adaptive Decision Router Integration

In `DEFAULT_TIER_ROUTES` (`src/providers/decision-router.ts`), both `fast` and `decision` routing tiers use `groq/llama-3.3-70b-versatile` cleanly by default, falling back to `openai/gpt-4o-mini` automatically if Groq rate limits trigger Daybreak cooldowns.

## Related Documentation

- [Routing Reference](/reference/routing-reference)
- [Provider Comparison](/providers/provider-comparison)
- [API Keys & SecretRefs](/guides/security/secrets-and-encryption)
