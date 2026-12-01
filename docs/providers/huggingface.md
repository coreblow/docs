---
title: Hugging Face Provider
description: Configure Hugging Face Inference Providers via HUGGINGFACE_HUB_TOKEN and extensions/huggingface in CoreBlow.
---

# Hugging Face Provider

Connect CoreBlow to **Hugging Face Inference** endpoints (`extensions/huggingface`) using your Hub token cleanly for open-weight chat completions and embeddings.

## Setup (`HUGGINGFACE_HUB_TOKEN` / `HF_TOKEN`)

Export `HF_TOKEN` (or `HUGGINGFACE_HUB_TOKEN`) and configure the target model cleanly in `~/.coreblow/coreblow.json`:

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "huggingface/Qwen/Qwen3-32B",
        fallbacks: ["ollama/qwen3:32b"]
      }
    }
  }
}
```

Verify model availability cleanly with `coreblow models status` or inspect capability profiles inside the Web Control UI `Models` tab.

## Related Documentation

- [DeepInfra Provider](/providers/deepinfra)
- [Embedding Providers](/providers/embedding-providers)
- [Model Providers Overview](/providers/index)
