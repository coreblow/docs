---
title: DeepSeek Provider
description: Configure DeepSeek Chat and DeepSeek Reasoner (R1) via DEEPSEEK_API_KEY and Adaptive Decision Router coding/deep tiers in CoreBlow.
---

# DeepSeek Provider

CoreBlow bundles native **DeepSeek** integration (`extensions/deepseek`, `src/providers/deepseek.ts`) supporting both `deepseek/deepseek-chat` (`coding` default tier) and `deepseek/deepseek-reasoner` (`deep` reasoning default tier).

## Configuration

Export `DEEPSEEK_API_KEY` cleanly in your environment or reference it in `~/.coreblow/coreblow.json`:

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "deepseek/deepseek-chat",
        fallbacks: ["deepseek/deepseek-reasoner", "ollama/qwen2.5-coder"]
      }
    }
  }
}
```

Verify key detection and tier defaults:

```bash
coreblow models status
```

## Adaptive Routing Integration

In `DEFAULT_TIER_ROUTES` (`src/providers/decision-router.ts`), `coding` defaults to `deepseek/deepseek-chat` (falling back to `ollama/qwen2.5-coder`) and `deep` defaults to `deepseek/deepseek-reasoner` (falling back to `openai/o3-mini`).

## Related Documentation

- [Routing Reference](/reference/routing-reference)
- [Reasoning & Chain of Thought](/user-guide/model-parameters)
- [Model Providers Overview](/providers/index)
