---
title: Moonshot (Kimi) Provider
description: Configure Moonshot AI and Kimi coding models via extensions/moonshot and extensions/kimi-coding in CoreBlow.
---

# Moonshot (Kimi) Provider

CoreBlow includes dedicated extensions for **Moonshot AI** (`extensions/moonshot`) and **Kimi Coding** (`extensions/kimi-coding`), suited for long-context reasoning and multi-file code understanding.

## Configuration

Configure your Moonshot API key (`MOONSHOT_API_KEY`) or run `coreblow onboard` to register provider profiles under `~/.coreblow/coreblow.json`:

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "moonshot/kimi-k2",
        fallbacks: ["deepseek/deepseek-chat"]
      }
    }
  }
}
```

Inspect active credentials and catalog entries anytime using `coreblow models status` or the Web Control UI `Models` tab.

## Related Documentation

- [Model Providers Overview](/providers/index)
- [DeepSeek Provider](/providers/deepseek)
- [Provider Comparison](/providers/provider-comparison)
