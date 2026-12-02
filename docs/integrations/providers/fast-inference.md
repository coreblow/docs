---
title: "Fast Inference & Open-Weight Cloud Hosts"
description: "Configure Groq, Cerebras, Fireworks AI, Together AI, DeepInfra, Hugging Face Inference, and NVIDIA NIM for high-throughput open-weight models."
read_when:
  - Configuring ultra-low-latency fast/decision tier models on Groq or Cerebras
  - Using serverless Llama/Qwen/DeepSeek endpoints across open-weight hosts
---

# Fast Inference & Open-Weight Cloud Hosts

Configure Groq, Cerebras, Fireworks AI, Together AI, DeepInfra, Hugging Face Inference, and NVIDIA NIM for high-throughput open-weight models.

## Groq Provider

Connect CoreBlow to **Groq** (`extensions/groq`, `src/providers/groq.ts`) for sub-second LPU token throughput on `fast` classification, summarization, and `decision` routing turns.

### Setup (`GROQ_API_KEY`)

Export `GROQ_API_KEY` or bind it via `coreblow onboard`:

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "groq/llama-3.3-70b-versatile",
        fallbacks: ["openai/gpt-4o-mini"]
      }
    }
  }
}
```

### Adaptive Decision Router Integration

In `DEFAULT_TIER_ROUTES` (`src/providers/decision-router.ts`), both `fast` and `decision` routing tiers use `groq/llama-3.3-70b-versatile` cleanly by default, falling back to `openai/gpt-4o-mini` automatically if Groq rate limits trigger Daybreak cooldowns.

## Cerebras Provider

CoreBlow supports **Cerebras** (`extensions/cerebras`) for high-throughput, wafer-scale token generation well suited to `fast` interactive coding edits and subagent synthesis.

### Setup (`CEREBRAS_API_KEY`)

Export `CEREBRAS_API_KEY` and configure Cerebras cleanly in `~/.coreblow/coreblow.json`:

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "cerebras/llama-3.3-70b",
        fallbacks: ["groq/llama-3.3-70b-versatile"]
      }
    }
  }
}
```

Combine Cerebras with CoreBlow's `Adaptive Decision Router` to keep `fast` and `decision` classification steps responsive while preserving `deep` or `coding` cloud fallbacks for complex reasoning turns.

## Fireworks AI Provider

CoreBlow integrates with **Fireworks AI** (`extensions/fireworks`) for fast serverless open-weight inference, tool calling, and custom fine-tuned LoRA deployments.

### Setup (`FIREWORKS_API_KEY`)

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

## Together AI Provider

Run open-weight Llama, Qwen, and DeepSeek checkpoints hosted on **Together AI** through `extensions/together`.

### Configuration (`TOGETHER_API_KEY`)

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

## DeepInfra Provider

CoreBlow connects cleanly to **DeepInfra** (`extensions/deepinfra`) for cost-effective serverless inference on Llama, Qwen, DeepSeek, and embedding weights.

### Setup (`DEEPINFRA_API_KEY`)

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

## Hugging Face Provider

Connect CoreBlow to **Hugging Face Inference** endpoints (`extensions/huggingface`) using your Hub token cleanly for open-weight chat completions and embeddings.

### Setup (`HUGGINGFACE_HUB_TOKEN` / `HF_TOKEN`)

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

## NVIDIA NIM Provider

Connect CoreBlow to **NVIDIA NIM** (`extensions/nvidia`) for accelerated Nemotron, Llama, Mistral, and DeepSeek NIM microservices — both on NVIDIA's hosted API catalog (`build.nvidia.com`) and self-hosted NIM containers.

### Setup (`NVIDIA_API_KEY`)

Export `NVIDIA_API_KEY` or define custom self-hosted NIM URLs inside `~/.coreblow/coreblow.json`:

```bash
export NVIDIA_API_KEY="nvapi-..."
coreblow models status
```

Switch models interactively with `/model nvidia/<model-id>` or pair self-hosted NIM endpoints cleanly with `Custom Models` overrides (`custom-models.md`).

## Related Documentation

- [Providers Overview](/integrations/providers)
- [Decision Router](/user-guide/providers-and-routing)
