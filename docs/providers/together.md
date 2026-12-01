---
title: Together AI Provider
description: Configure Together AI hosted open-weight models via TOGETHER_API_KEY and extensions/together in CoreBlow.
---

# Together AI Provider

Run open-weight Llama, Qwen, and DeepSeek checkpoints hosted on **Together AI** through `extensions/together`.

## Configuration (`TOGETHER_API_KEY`)

Export `TOGETHER_API_KEY` or bind it via `${TOGETHER_API_KEY}` in `~/.coreblow/coreblow.json`:

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "together/meta-llama/Llama-3.3-70B-Instruct-Turbo",
        fallbacks: ["groq/llama-3.3-70b-versatile"]
      }
    }
  }
}
```

Together endpoints integrate seamlessly with CoreBlow streaming, JSON-schema tool calling, and credential-pool rotation on HTTP `429` limits. Verify availability cleanly with `coreblow models status`.

## Related Documentation

- [Fireworks AI Provider](/providers/fireworks)
- [OpenRouter Provider](/providers/openrouter)
- [Model Providers Overview](/providers/index)
