---
title: Cerebras Provider
description: Configure ultra-low-latency Cerebras inference via CEREBRAS_API_KEY and extensions/cerebras in CoreBlow.
---

# Cerebras Provider

CoreBlow supports **Cerebras** (`extensions/cerebras`) for high-throughput, wafer-scale token generation well suited to `fast` interactive coding edits and subagent synthesis.

## Setup (`CEREBRAS_API_KEY`)

Export `CEREBRAS_API_KEY` and configure Cerebras cleanly in `~/.coreblow/coreblow.json`:

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "cerebras/llama-3.3-70b",
        fallbacks: ["groq/llama-3.3-70b-versatile"]
      }
    }
  }
}
```

Combine Cerebras with CoreBlow's `Adaptive Decision Router` to keep `fast` and `decision` classification steps responsive while preserving `deep` or `coding` cloud fallbacks for complex reasoning turns.

## Related Documentation

- [Groq Provider](/providers/groq)
- [Adaptive Decision Router](/user-guide/providers-and-routing)
- [Model Providers Overview](/providers/index)
