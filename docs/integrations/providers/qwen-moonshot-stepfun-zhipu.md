---
title: "Qwen, Moonshot, StepFun & Zhipu (Z.AI) Providers"
description: "Connect Alibaba Qwen (cloud/OAuth), Moonshot Kimi, StepFun, and Zhipu Z.AI GLM models."
read_when:
  - Configuring Qwen, Moonshot, StepFun, or Z.AI GLM providers
---

# Qwen, Moonshot, StepFun & Zhipu (Z.AI) Providers

Connect Alibaba Qwen (cloud/OAuth), Moonshot Kimi, StepFun, and Zhipu Z.AI GLM models.

## Qwen Provider

CoreBlow supports **Qwen** across cloud API keys, portal OAuth authentication (`extensions/qwen`, `extensions/qwen-auth`, `extensions/qwen-portal-auth`), and sovereign local deployment via [Ollama](/integrations/providers/ollama).

### Cloud & Portal Setup

Run `coreblow onboard` to authenticate via Qwen Portal OAuth or configure `modelstudio` / `qwen` credentials under `~/.coreblow/coreblow.json`, then verify active models with `coreblow models status`.

### Local Qwen Coder & Sovereign Fallbacks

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

## Moonshot (Kimi) Provider

CoreBlow includes dedicated extensions for **Moonshot AI** (`extensions/moonshot`) and **Kimi Coding** (`extensions/kimi-coding`), suited for long-context reasoning and multi-file code understanding.

### Configuration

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

## StepFun Provider

CoreBlow bundles **StepFun** support (`extensions/stepfun`) so operators can connect Step-family chat, reasoning, and multimodal models alongside standard CoreBlow routing and fallback chains.

### Setup & Discovery

Configure your `STEPFUN_API_KEY` via environment variables or `coreblow onboard` cleanly, then confirm model catalog detection:

```bash
coreblow onboard
coreblow models status
```

Once configured under `~/.coreblow/coreblow.json`, StepFun models can serve as primary turn engines or dedicated tier targets within `Adaptive Decision Router`.

## Zhipu AI (Z.AI / GLM) Provider

CoreBlow supports **Z.AI / Zhipu GLM** models natively via `extensions/zai`, enabling GLM reasoning, tool-calling, and coding workflows inside CoreBlow agents and CoreFlow swarms.

### Setup & Model Selection

Bind your `ZAI_API_KEY` cleanly via `coreblow onboard` or environment SecretRefs (`${ZAI_API_KEY}`) inside `~/.coreblow/coreblow.json`:

```bash
coreblow onboard
coreblow models status
```

After onboarding, select your active GLM model anytime via `coreblow model` or `/model zai/<model-id>`.

## Related Documentation

- [Providers Overview](/integrations/providers)
- [MiniMax Provider](/integrations/providers/minimax)
