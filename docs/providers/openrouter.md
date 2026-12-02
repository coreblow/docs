---
title: OpenRouter Provider
description: Access multi-vendor foundation models through one unified OpenRouter API key in CoreBlow.
---

# OpenRouter Provider

Route requests through **OpenRouter** (`extensions/openrouter`, `src/providers/openrouter.ts`) using a single `OPENROUTER_API_KEY` to access Anthropic, OpenAI, DeepSeek, Google, Meta, and Qwen endpoints via unified routing.

## Setup & Model Format

Export `OPENROUTER_API_KEY` and address models using the `openrouter/<vendor>/<model>` prefix (`CLOUD_PROVIDER_ENV_KEYS`):

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "openrouter/anthropic/claude-sonnet-4",
        fallbacks: ["openrouter/deepseek/deepseek-r1"]
      }
    }
  }
}
```

## Verification & Failover

Check discovered OpenRouter catalog items via `coreblow models status`. Combine OpenRouter cleanly with direct provider credentials or local Ollama in `agents.defaults.model.fallbacks` for multi-path resilience.

## Related Documentation

- [Model Providers Overview](/providers/index)
- [Provider Reliability](/providers/provider-reliability)
- [Adaptive Decision Router](/user-guide/providers-and-routing)
