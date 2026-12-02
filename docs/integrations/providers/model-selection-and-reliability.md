---
title: "Model Selection, Provider Comparison & Quota Failover"
description: "Select models across task tiers, compare hosting trade-offs, configure multi-key pools with HTTP 429 cooldowns, and enable Daybreak 5h/24h quota failover."
read_when:
  - Choosing primary vs fallback models across providers
  - Configuring credential pool rotation and Daybreak quota failover
---

# Model Selection, Provider Comparison & Quota Failover

Select models across task tiers, compare hosting trade-offs, configure multi-key pools with HTTP 429 cooldowns, and enable Daybreak 5h/24h quota failover.

## Model Selection Guide

CoreBlow starts model-agnostic (`activeModel: null` / `not configured` until selected via `coreblow model` or `coreblow onboard`), letting operators pair the exact right cloud or local model with each agent and task tier.

### Interactive Selection & Live Switching

- **Terminal picker (`coreblow model` / `coreblow models list`)**: Displays live discovered cloud keys (`CLOUD_PROVIDER_ENV_KEYS`), saved OAuth profiles, and local Ollama weights (`/api/tags`).
- **In-session override (`/model <provider/model>`)**: Switches the active session model cleanly inside Interactive TUI or Web Chat without losing conversation history or Cory startup snapshots.

### Matching Models to CoreFlow Tiers (`SubagentRouteTier`)

- **`fast` & `decision`**: Ultra-low-latency classification and turn routing (`groq/llama-3.3-70b-versatile`, `google/gemini-2.5-flash`).
- **`coding`**: High accuracy on patches, refactoring, and tool JSON (`anthropic/claude-sonnet-4-6`, `deepseek/deepseek-chat`, `ollama/qwen2.5-coder`).
- **`deep`**: Complex debugging and multi-file planning (`anthropic/claude-opus-4-6`, `deepseek/deepseek-reasoner`, `openai/o3-mini`).
- **`local`**: Sovereign offline workloads (`ollama/qwen3:32b`).

## Provider Comparison

Compare supported CoreBlow provider families by hosting model, authentication method, prompt caching support, and local/enterprise fit.

### Supported Provider Categories

| Category | Supported Providers | Best Suited For |
| :--- | :--- | :--- |
| **Frontier Cloud** | [Anthropic](/integrations/providers/anthropic), [OpenAI](/integrations/providers/openai), [Google Gemini](/integrations/providers/google-and-vertex), [xAI Grok](/integrations/providers/deepseek-and-mistral), [Mistral](/integrations/providers/deepseek-and-mistral) | Coding, multimodal `vision`, complex tool schemas, and prompt caching |
| **Reasoning & Open-Weight Cloud** | [DeepSeek](/integrations/providers/deepseek-and-mistral), [Qwen](/integrations/providers/qwen-moonshot-stepfun-zhipu), [MiniMax](/integrations/providers/minimax), [Moonshot](/integrations/providers/qwen-moonshot-stepfun-zhipu), [StepFun](/integrations/providers/qwen-moonshot-stepfun-zhipu), [Zhipu](/integrations/providers/qwen-moonshot-stepfun-zhipu) | Cost-efficient `coding` and `deep` reasoning routes |
| **High-Throughput Inference** | [Groq](/integrations/providers/fast-inference), [Cerebras](/integrations/providers/fast-inference), [Together](/integrations/providers/fast-inference), [Fireworks](/integrations/providers/fast-inference), [DeepInfra](/integrations/providers/fast-inference), [Hugging Face](/integrations/providers/fast-inference), [NVIDIA NIM](/integrations/providers/fast-inference) | Sub-second `fast` / `decision` routing and hosted open weights |
| **Enterprise & Aggregators** | [Amazon Bedrock](/integrations/providers/bedrock-and-azure), [Google Vertex AI](/integrations/providers/google-and-vertex), [Azure OpenAI](/integrations/providers/bedrock-and-azure), [OpenRouter](/integrations/providers/openrouter-and-gateways), [Cloudflare AI](/integrations/providers/openrouter-and-gateways), [LiteLLM](/integrations/providers/openrouter-and-gateways) | IAM governance, regional compliance, virtual keys, and unified billing |
| **Sovereign Local** | [Ollama](/integrations/providers/ollama), vLLM, LM Studio, SGLang | 100% air-gapped offline execution and Daybreak fallback |

### Combining Providers Safely

Because `Adaptive Decision Router` routes cleanly per tier and falls back automatically across providers, most teams mix frontier coding primaries with fast routing models and a local Ollama safety net.

## Provider Reliability & Quota Failover

CoreBlow protects long-running Interactive TUI, channel, and CoreFlow autonomous runs from upstream provider outages and burst rate limits using multi-layer failover in `src/providers/`.

### Layer 1 — Multi-Key Credential Pool Rotation (`credential-pool.ts`)

Bind multiple API keys or OAuth profiles to a single provider:

- HTTP `429` or auth cooldown responses mark only the affected credential with bounded backoff (`cooldownUntilMs`) while traffic shifts seamlessly to healthy keys in the pool.
- Inspect live pool health safely (masked keys only via `maskApiKey`) through `GET /api/corehub/providers/pools` or `coreblow models status`.

### Layer 2 — Daybreak 5h/24h Quota-Window Failover (`decision-router.ts`)

When an entire provider exhausts its rolling 5h/24h token window (`UsageWindowGauge`), **Daybreak** promotes healthy fallbacks in strict order:

1. Configured `fallbackProviderId` / `fallbackModelId` (`agents.defaults.model.fallbacks`).
2. Local sovereign `ollama/<localModel>` (`local` runtime) when all cloud fallbacks are exhausted or in cooldown.
3. Sovereign edge `vllm/default` fallback so critical workflows degrade gracefully rather than dropping state.

### Layer 3 — Embedding Circuit Breaker (`embedding-circuit-breaker.ts`)

Vector retrieval monitors embedding timeouts separately and degrades cleanly to local SQLite `FTS5` / BM25 recall without interrupting active agent turns.

## Related Documentation

- [Providers Overview](/integrations/providers)
- [Adaptive Decision Router](/user-guide/providers-and-routing)
