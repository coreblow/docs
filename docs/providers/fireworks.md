---
title: Fireworks AI Provider
description: Configure Fireworks AI serverless and fine-tuned open models via FIREWORKS_API_KEY and extensions/fireworks in CoreBlow.
---

# Fireworks AI Provider

CoreBlow integrates with **Fireworks AI** (`extensions/fireworks`) for fast serverless open-weight inference, tool calling, and custom fine-tuned LoRA deployments.

## Setup (`FIREWORKS_API_KEY`)

Export `FIREWORKS_API_KEY` and select your target Fireworks model under `~/.coreblow/coreblow.json`:

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "fireworks/accounts/fireworks/models/llama-v3p3-70b-instruct",
        fallbacks: ["together/meta-llama/Llama-3.3-70B-Instruct-Turbo"]
      }
    }
  }
}
```

Verify configuration and credential detection cleanly with `coreblow models status`.

## Related Documentation

- [Together AI Provider](/providers/together)
- [Fine-Tuning vs. Cory & EvoLoop](/concepts/fine-tuning-concept)
- [Model Providers Overview](/providers/index)
