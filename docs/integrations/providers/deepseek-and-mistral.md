---
title: "DeepSeek, Mistral & xAI Grok Providers"
description: "Configure DeepSeek Chat/R1, Mistral cloud & Codestral models, and xAI Grok endpoints inside CoreBlow."
read_when:
  - Setting up DEEPSEEK_API_KEY, MISTRAL_API_KEY, or XAI_API_KEY
---

# DeepSeek, Mistral & xAI Grok Providers

Configure DeepSeek Chat/R1, Mistral cloud & Codestral models, and xAI Grok endpoints inside CoreBlow.

## DeepSeek Provider

CoreBlow bundles native **DeepSeek** integration (`extensions/deepseek`, `src/providers/deepseek.ts`) supporting both `deepseek/deepseek-chat` (`coding` default tier) and `deepseek/deepseek-reasoner` (`deep` reasoning default tier).

### Configuration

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

### Adaptive Routing Integration

In `DEFAULT_TIER_ROUTES` (`src/providers/decision-router.ts`), `coding` defaults to `deepseek/deepseek-chat` (falling back to `ollama/qwen2.5-coder`) and `deep` defaults to `deepseek/deepseek-reasoner` (falling back to `openai/o3-mini`).

## Mistral Provider

Connect CoreBlow to Mistral AI models — including `mistral-large-latest` and code-specialized Codestral endpoints (`extensions/mistral`, `src/providers/mistral.ts`).

### Setup (`MISTRAL_API_KEY`)

Export `MISTRAL_API_KEY` cleanly or configure it during `coreblow onboard`:

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "mistral/mistral-large-latest",
        fallbacks: ["ollama/qwen3:32b"]
      }
    }
  }
}
```

Verify active discovery:

```bash
coreblow models status
```

CoreBlow handles tool-call normalization and streaming deltas cleanly across Mistral API endpoints and falls back automatically along configured chains during transient `429` limits.

## xAI Grok Provider

Connect CoreBlow to xAI Grok models (`extensions/xai` and `CLOUD_PROVIDER_ENV_KEYS` in `src/agents/live-model-discovery.ts`), including `xai/grok-3-mini` and multimodal vision models.

### Setup (`XAI_API_KEY`)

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

- [Providers Overview](/integrations/providers)
- [Model Selection & Failover](/integrations/providers/model-selection-and-reliability)
