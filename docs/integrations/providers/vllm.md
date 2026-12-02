---
title: vLLM Self-Hosted Provider
description: Connect CoreBlow to local or GPU cluster vLLM OpenAI-compatible inference servers (http://127.0.0.1:8000/v1, VLLM_API_KEY) and Daybreak vllm/default failover.
read_when:
  - Serving self-hosted open-weight models via vLLM behind an OpenAI-compatible API
  - Configuring coreblow onboard --auth-choice vllm or models.providers.vllm
  - Troubleshooting local GPU endpoint timeouts or token streaming on vLLM
---

# vLLM Self-Hosted Provider

CoreBlow bundles native support for **vLLM** (`extensions/vllm/`) so workstations and private GPU servers run high-throughput open-weight inference without outbound cloud calls.

## Defaults (`extensions/vllm/defaults.ts`)

| Setting | Default Value | Purpose |
| --- | --- | --- |
| **Base URL** | `http://127.0.0.1:8000/v1` (`VLLM_DEFAULT_BASE_URL`) | OpenAI-compatible vLLM API endpoint |
| **Environment Variable** | `VLLM_API_KEY` (`VLLM_DEFAULT_API_KEY_ENV_VAR`) | Bearer API key when `--api-key` auth is enabled on vLLM |
| **Example Model ID** | `meta-llama/Meta-Llama-3-8B-Instruct` (`VLLM_MODEL_PLACEHOLDER`) | Starter model identifier (`buildVllmProvider`) |
| **Daybreak Local Fallback** | `vllm/default` | Sovereign local fallback target in `decision-router.ts` when cloud quotas exhaust |

## Quick Setup (`coreblow onboard` & `coreblow.json`)

Start your vLLM OpenAI-compatible server on port `8000`, then register the endpoint interactively or declaratively:

```bash
# Guided setup via onboarding wizard
coreblow onboard --auth-choice vllm

# Verify model discovery and readiness
coreblow models status --json
```

Declarative configuration in `~/.coreblow/coreblow.json`:

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "vllm/meta-llama/Meta-Llama-3-8B-Instruct"
      }
    }
  },
  models: {
    providers: {
      vllm: {
        baseUrl: "http://127.0.0.1:8000/v1",
        apiKey: "${VLLM_API_KEY}",
        api: "openai-completions"
      }
    }
  }
}
```

## Qwen Thinking Stream Handling & Daybreak Failover

`extensions/vllm` wraps streaming responses with `wrapVllmProviderStream` (`createVllmQwenThinkingWrapper`) so Qwen reasoning blocks stream cleanly into the Ink TUI and Web Control UI `<think>` toggles. Combined with **Adaptive Decision Router**, vLLM serves both explicit `local` tier turns and offline Daybreak fallbacks.

## Failure & Recovery

| Failure Symptom | Likely Cause | Recovery Action |
| --- | --- | --- |
| Connection refused on `127.0.0.1:8000` | vLLM server not running or bound to non-default port | Start `vllm serve` or update `models.providers.vllm.baseUrl` |
| HTTP `401` against secured vLLM instance | `VLLM_API_KEY` missing or mismatched | Export `VLLM_API_KEY` matching `--api-key` or store via `SecretRef` |
| Tool call JSON malformed on smaller checkpoints | High decoding temperature | Keep `temperature <= 0.2` and launch vLLM with `--enable-auto-tool-choice` |

## Related Documentation

- [Local Models Overview](/integrations/providers/local-models)
- [Ollama Local Provider](/integrations/providers/ollama)
- [Custom Models & OpenAI-Compatible Endpoints](/integrations/providers/custom-models)
