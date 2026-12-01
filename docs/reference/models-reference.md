---
title: Models Reference
description: Model identifier syntax (<provider>/<modelId>), unconfigured null readiness, live discovery rules, and WebSocket models.list schema in CoreBlow.
---

# Models Reference

Canonical reference for CoreBlow model identifiers, catalog readiness fields (`DefaultModelReadiness`), and discovery precedence.

## Canonical `<provider>/<modelId>` Identifiers

CoreBlow addresses every model unambiguously by `<provider>/<modelId>` (for example `anthropic/claude-sonnet-4-6`, `openai/gpt-5.4`, `google/gemini-2.5-pro`, `deepseek/deepseek-reasoner`, `ollama/qwen3:32b`).

## Empty Default Readiness (`DefaultModelReadiness`)

When `agents.defaults.model.primary` is unset and no auth profile is configured:

- `ready`: `false`
- `activeModel`: `null`
- `guidance`: `"Run \`coreblow model\` to select an active model or \`coreblow onboard\` to configure a provider."`

## Live Model Catalog & Discovery (`models.list`)

`models.list` (WebSocket `operator.read` scope) returns `{ models, defaultModel }`, combining:

1. Custom `models.providers` entries in `coreblow.json`.
2. Discovered `CLOUD_PROVIDER_ENV_KEYS` and saved `auth-profiles.json` credentials.
3. Live local models polled from Ollama (`/api/tags`), vLLM, and LM Studio.

## Related Documentation

- [Model Providers Overview](/providers/index)
- [Provider Format Reference](/reference/provider-format)
- [Provider API Reference](/reference/provider-api)
