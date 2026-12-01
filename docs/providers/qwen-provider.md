---
title: Qwen Provider
description: Configure Alibaba Qwen cloud, OAuth portal, and local Qwen weights via extensions/qwen and Ollama in CoreBlow.
---

# Qwen Provider

CoreBlow supports **Qwen** across cloud API keys, portal OAuth authentication (`extensions/qwen`, `extensions/qwen-auth`, `extensions/qwen-portal-auth`), and sovereign local deployment via [Ollama](/providers/ollama).

## Cloud & Portal Setup

Run `coreblow onboard` to authenticate via Qwen Portal OAuth or configure `modelstudio` / `qwen` credentials under `~/.coreblow/coreblow.json`, then verify active models with `coreblow models status`.

## Local Qwen Coder & Sovereign Fallbacks

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "qwen/qwen-max",
        fallbacks: ["ollama/qwen2.5-coder", "ollama/qwen3:32b"]
      }
    }
  }
}
```

`DEFAULT_TIER_ROUTES` pairs `coding` Daybreak fallbacks directly with local `ollama/qwen2.5-coder` for offline coding resilience.

## Related Documentation

- [Ollama Local Provider](/providers/ollama)
- [Local Models Guide](/providers/local-models-guide)
- [Model Providers Overview](/providers/index)
