---
title: Zhipu AI (Z.AI / GLM) Provider
description: Configure Zhipu AI / Z.AI GLM models via extensions/zai in CoreBlow.
---

# Zhipu AI (Z.AI / GLM) Provider

CoreBlow supports **Z.AI / Zhipu GLM** models natively via `extensions/zai`, enabling GLM reasoning, tool-calling, and coding workflows inside CoreBlow agents and CoreFlow swarms.

## Setup & Model Selection

Bind your `ZAI_API_KEY` cleanly via `coreblow onboard` or environment SecretRefs (`${ZAI_API_KEY}`) inside `~/.coreblow/coreblow.json`:

```bash
coreblow onboard
coreblow models status
```

After onboarding, select your active GLM model anytime via `coreblow model` or `/model zai/<model-id>`.

## Related Documentation

- [Model Providers Overview](/providers/index)
- [Qwen Provider](/providers/qwen-provider)
- [MiniMax Provider](/providers/minimax)
