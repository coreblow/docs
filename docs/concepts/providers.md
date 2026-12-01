---
title: Providers Concept
description: Unified ProviderRegistry, model-agnostic onboarding, credential pools, and capability-driven routing across cloud and local backends in CoreBlow.
---

# Providers Concept

CoreBlow abstracts model APIs behind a unified `ProviderRegistry` (`src/providers/provider-registry.ts`), letting agents switch seamlessly between Anthropic, OpenAI, Google Gemini, DeepSeek, Groq, Ollama, vLLM, and OpenAI-compatible gateways without rewriting prompts or tools.

## Model-Agnostic First-Run Posture

CoreBlow never silently hardcodes a default third-party provider when unconfigured (`defaultModel` returns `null` until you choose a model via `coreblow model`, `coreblow onboard`, or `coreblow.json`). Combined with `COREBLOW_STATE_DIR`, multiple isolated projects or CI runs never collide over provider credentials.

## Credential Pooling & Cooldown Rotation

Under `src/providers/credential-pool.ts`, operators can register multiple API keys or OAuth profiles per provider:

- Rate-limited (`429`) profiles enter exponential cooldown automatically while healthy pool keys take over transparently.
- Masking utilities (`maskApiKey`) ensure Control UI status views (`/api/corehub/providers/pools`) never leak plaintext keys.

## Live Endpoint Probing & Failover

`DefaultModelReadiness` and `probeLocalOllamaModels` verify active configuration continuously before running turns, failing over along `agents.defaults.model.fallbacks` or Daybreak quota windows when primary limits tighten.

## Related Documentation

- [Model Providers Overview](/providers/index)
- [Provider Abstraction Design](/design/provider-abstraction)
- [Provider Debugging](/debug/provider-debug)
