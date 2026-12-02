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

- **Frontier Cloud**: [Anthropic](/providers/anthropic), [OpenAI](/providers/openai), [Google Gemini](/providers/google), [xAI Grok](/providers/xai-grok), [Mistral](/providers/mistral), [DeepSeek](/providers/deepseek), [MiniMax](/providers/minimax), [Qwen](/providers/qwen-provider), [Moonshot](/providers/moonshot), [StepFun](/providers/stepfun), [Zhipu (Z.AI)](/providers/zhipu).
- **Enterprise & Gateways**: [Amazon Bedrock](/providers/bedrock), [Google Vertex AI](/providers/vertex), [Azure OpenAI (Foundry)](/providers/azure-openai), [OpenRouter](/providers/openrouter), [Cloudflare AI Gateway](/providers/cloudflare-ai), [LiteLLM](/providers/litellm).
- **Fast Inference & Hosting**: [Groq](/providers/groq), [Cerebras](/providers/cerebras), [Fireworks AI](/providers/fireworks), [Together AI](/providers/together), [DeepInfra](/providers/deepinfra), [Hugging Face](/providers/huggingface), [NVIDIA NIM](/providers/nvidia-nim).
- **Local Sovereign**: [Ollama](/providers/ollama), vLLM, LM Studio, SGLang, and [Custom OpenAI-Compatible Endpoints](/custom-models).

## Related Documentation

- [Adaptive Decision Router](/user-guide/providers-and-routing)
- [Model Selection Guide](/providers/model-selection-guide)
- [Custom Models & Endpoints](/custom-models)
