---
title: LiteLLM Proxy Provider
description: Connect CoreBlow to LiteLLM Proxy endpoints via extensions/litellm for centralized enterprise routing and virtual keys.
---

# LiteLLM Proxy Provider

CoreBlow includes dedicated **LiteLLM** integration (`extensions/litellm`) so organizations already running a LiteLLM Proxy Server can expose governed virtual keys, enterprise spend limits, and custom model aliases cleanly inside CoreBlow.

## Configuration

Export `LITELLM_API_KEY` or bind your LiteLLM proxy URL and API key cleanly via `coreblow onboard` or `~/.coreblow/coreblow.json`:

```bash
coreblow onboard
coreblow models status
```

Pair LiteLLM virtual keys cleanly with CoreBlow's local `usage.status` telemetry and RBAC policies (`rbac.db`) so individual teams or CoreFlow worker profiles stay isolated.

## Related Documentation

- [OpenRouter Provider](/providers/openrouter)
- [Cloudflare AI Gateway Provider](/providers/cloudflare-ai)
- [Custom Models & Endpoints](/custom-models)
