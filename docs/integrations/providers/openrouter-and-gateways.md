---
title: "OpenRouter, LiteLLM & Cloudflare AI Gateway"
description: "Route CoreBlow model requests through unified multi-vendor routers including OpenRouter, LiteLLM proxies, and Cloudflare AI Gateway."
read_when:
  - Using one API key for multi-vendor routing or edge proxy telemetry
---

# OpenRouter, LiteLLM & Cloudflare AI Gateway

Route CoreBlow model requests through unified multi-vendor routers including OpenRouter, LiteLLM proxies, and Cloudflare AI Gateway.

## OpenRouter Provider

Route requests through **OpenRouter** (`extensions/openrouter`, `src/providers/openrouter.ts`) using a single `OPENROUTER_API_KEY` to access Anthropic, OpenAI, DeepSeek, Google, Meta, and Qwen endpoints via unified routing.

### Setup & Model Format

Export `OPENROUTER_API_KEY` and address models using the `openrouter/<vendor>/<model>` prefix (`CLOUD_PROVIDER_ENV_KEYS`):

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "openrouter/anthropic/claude-sonnet-4",
        fallbacks: ["openrouter/deepseek/deepseek-r1"]
      }
    }
  }
}
```

### Verification & Failover

Check discovered OpenRouter catalog items via `coreblow models status`. Combine OpenRouter cleanly with direct provider credentials or local Ollama in `agents.defaults.model.fallbacks` for multi-path resilience.

## LiteLLM Proxy Provider

CoreBlow includes dedicated **LiteLLM** integration (`extensions/litellm`) so organizations already running a LiteLLM Proxy Server can expose governed virtual keys, enterprise spend limits, and custom model aliases cleanly inside CoreBlow.

### Configuration

Export `LITELLM_API_KEY` or bind your LiteLLM proxy URL and API key cleanly via `coreblow onboard` or `~/.coreblow/coreblow.json`:

```bash
coreblow onboard
coreblow models status
```

Pair LiteLLM virtual keys cleanly with CoreBlow's local `usage.status` telemetry and RBAC policies (`rbac.db`) so individual teams or CoreFlow worker profiles stay isolated.

## Cloudflare AI Gateway Provider

Connect CoreBlow through **Cloudflare AI Gateway** (`extensions/cloudflare-ai-gateway`) when your deployment requires centralized upstream request logging, response caching, rate-limiting analytics, or unified gateway tokens.

### Setup (`CLOUDFLARE_AI_GATEWAY_API_KEY`)

Configure Cloudflare AI Gateway credentials (`cloudflare-ai-gateway`) via `coreblow onboard` or under `models.providers` in `~/.coreblow/coreblow.json`:

```bash
coreblow onboard
coreblow models status
```

Pair Cloudflare AI Gateway with CoreBlow's local `usage.status` tracking and `SecretRedactor` output scrubbing for end-to-end auditability across team environments.

## Related Documentation

- [Providers Overview](/integrations/providers)
- [Model Selection & Failover](/integrations/providers/model-selection-and-reliability)
