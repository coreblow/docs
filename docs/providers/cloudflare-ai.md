---
title: Cloudflare AI Gateway Provider
description: Route CoreBlow provider traffic through Cloudflare AI Gateway using extensions/cloudflare-ai-gateway for caching and telemetry.
---

# Cloudflare AI Gateway Provider

Connect CoreBlow through **Cloudflare AI Gateway** (`extensions/cloudflare-ai-gateway`) when your deployment requires centralized upstream request logging, response caching, rate-limiting analytics, or unified gateway tokens.

## Setup (`CLOUDFLARE_AI_GATEWAY_API_KEY`)

Configure Cloudflare AI Gateway credentials (`cloudflare-ai-gateway`) via `coreblow onboard` or under `models.providers` in `~/.coreblow/coreblow.json`:

```bash
coreblow onboard
coreblow models status
```

Pair Cloudflare AI Gateway with CoreBlow's local `usage.status` tracking and `SecretRedactor` output scrubbing for end-to-end auditability across team environments.

## Related Documentation

- [OpenRouter Provider](/providers/openrouter)
- [LiteLLM Provider](/providers/litellm)
- [Proxy Configuration](/proxy-config)
