---
title: xAI Grok Provider
description: Configure xAI Grok models via XAI_API_KEY and extensions/xai in CoreBlow.
---

# xAI Grok Provider

Connect CoreBlow to xAI Grok models (`extensions/xai` and `CLOUD_PROVIDER_ENV_KEYS` in `src/agents/live-model-discovery.ts`), including `xai/grok-3-mini` and multimodal vision models.

## Setup (`XAI_API_KEY`)

Export `XAI_API_KEY` or bind your SecretRef inside `~/.coreblow/coreblow.json`:

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "xai/grok-3-mini",
        fallbacks: ["openai/gpt-4o"]
      }
    }
  }
}
```

Verify key discovery cleanly with `coreblow models status` or switch dynamically in Interactive TUI / Web Chat with `/model xai/grok-3-mini`.

## Related Documentation

- [Model Providers Overview](/providers/index)
- [Model Selection Guide](/providers/model-selection-guide)
- [Vision Providers](/providers/vision-providers)
