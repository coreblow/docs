---
title: DeepInfra Provider
description: Configure DeepInfra hosted open-weight models via DEEPINFRA_API_KEY and extensions/deepinfra in CoreBlow.
---

# DeepInfra Provider

CoreBlow connects cleanly to **DeepInfra** (`extensions/deepinfra`) for cost-effective serverless inference on Llama, Qwen, DeepSeek, and embedding weights.

## Setup (`DEEPINFRA_API_KEY`)

Export `DEEPINFRA_API_KEY` and configure DeepInfra under `agents.defaults.model` in `~/.coreblow/coreblow.json`:

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "deepinfra/meta-llama/Llama-3.3-70B-Instruct",
        fallbacks: ["ollama/qwen3:32b"]
      }
    }
  }
}
```

Run `coreblow models status` to confirm credentials, and adjust credential pools cleanly via `/api/corehub/providers/pools` when rotating team keys.

## Related Documentation

- [Hugging Face Provider](/providers/huggingface)
- [Together AI Provider](/providers/together)
- [Model Providers Overview](/providers/index)
