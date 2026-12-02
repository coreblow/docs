---
title: "Model Providers Overview"
description: "Model-agnostic CoreBlow provider architecture — unconfigured null default, live model discovery, Daybreak quota failover, and COREBLOW_STATE_DIR isolation."
read_when:
  - Comparing supported cloud gateways and sovereign local providers
  - Configuring model-agnostic defaults and auto-discovery
---

# Model Providers Overview

CoreBlow is completely **model-agnostic**. On a fresh install with no configured provider credentials, the default active model intentionally resolves to `null` (`not configured`) rather than guessing an unauthenticated upstream endpoint — guiding users clearly to run `coreblow model` or `coreblow onboard` (`ACTIONABLE_MODEL_GUIDANCE` in `src/agents/live-model-discovery.ts`).

## Live Model Discovery & Config Isolation

When you run `coreblow onboard`, `coreblow model`, or open the Web Control UI `Models` tab:

- **Cloud API discovery (`CLOUD_PROVIDER_ENV_KEYS`)**: Automatically detects active keys (`ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `GROQ_API_KEY`, `DEEPSEEK_API_KEY`, `MISTRAL_API_KEY`, `XAI_API_KEY`) and auth profiles.
- **Local Ollama auto-probe (`probeLocalOllamaModels`)**: Probes `http://127.0.0.1:11434/api/tags` (`OLLAMA_HOST` / `OLLAMA_BASE_URL`) within a bounded timeout so pulled local weights appear immediately.
- **Profile isolation (`COREBLOW_STATE_DIR`)**: Setting `COREBLOW_STATE_DIR` isolates provider catalogs, `auth-profiles.json`, and `coreblow.json` cleanly per environment.

## Primary Cloud & Sovereign Providers

CoreBlow bundles native and extension adapters (`extensions/*`) for:

- **Frontier Cloud**: [Anthropic](/integrations/providers/anthropic), [OpenAI](/integrations/providers/openai), [Google Gemini](/integrations/providers/google-and-vertex), [xAI Grok](/integrations/providers/deepseek-and-mistral), [Mistral](/integrations/providers/deepseek-and-mistral), [DeepSeek](/integrations/providers/deepseek-and-mistral), [MiniMax](/integrations/providers/minimax), [Qwen](/integrations/providers/qwen-moonshot-stepfun-zhipu), [Moonshot](/integrations/providers/qwen-moonshot-stepfun-zhipu), [StepFun](/integrations/providers/qwen-moonshot-stepfun-zhipu), [Zhipu (Z.AI)](/integrations/providers/qwen-moonshot-stepfun-zhipu).
- **Enterprise & Gateways**: [Amazon Bedrock](/integrations/providers/bedrock-and-azure), [Google Vertex AI](/integrations/providers/google-and-vertex), [Azure OpenAI (Foundry)](/integrations/providers/bedrock-and-azure), [OpenRouter](/integrations/providers/openrouter-and-gateways), [Cloudflare AI Gateway](/integrations/providers/openrouter-and-gateways), [LiteLLM](/integrations/providers/openrouter-and-gateways).
- **Fast Inference & Hosting**: [Groq](/integrations/providers/fast-inference), [Cerebras](/integrations/providers/fast-inference), [Fireworks AI](/integrations/providers/fast-inference), [Together AI](/integrations/providers/fast-inference), [DeepInfra](/integrations/providers/fast-inference), [Hugging Face](/integrations/providers/fast-inference), [NVIDIA NIM](/integrations/providers/fast-inference).
- **Local Sovereign**: [Ollama](/integrations/providers/ollama), vLLM, LM Studio, SGLang, and [Custom OpenAI-Compatible Endpoints](/integrations/providers/custom-models).

## Related Documentation

- [Adaptive Decision Router](/user-guide/providers-and-routing)
- [Model Selection Guide](/integrations/providers/model-selection-and-reliability)
- [Custom Models & Endpoints](/integrations/providers/custom-models)
