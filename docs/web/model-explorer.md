---
title: Web Model Explorer
description: Browse configured cloud and local Ollama/vLLM models, inspect capabilities, and switch defaults in the Control UI Models tab.
---

# Web Model Explorer

The **Models** tab (`models`) lets operators browse every discovered cloud, gateway-proxied, and local model catalog entry exposed by CoreBlow in one searchable view.

## Live Catalog Inspection (`models.list`)

Backed by the `models.list` WebSocket RPC method, the **Models** view shows:

- **Primary & Fallback Routing**: Clearly marks `agents.defaults.model.primary` (`defaultModel`) alongside configured fallback candidates.
- **Model Capabilities**: Inspects context window capacity, vision/image support (`image/png`, `jpeg`, `webp`, `gif`), tool-calling support, and reasoning support per provider ID (e.g., `anthropic/claude-sonnet-4-6`, `openai/gpt-5.4`, `ollama/qwen3:32b`).
- **Local Runtime Auto-Discovery**: Automatically lists reachable loopback inference servers detected via `autoDiscoverRuntimeEndpoints` (such as Ollama on port `11434`, vLLM, and LM Studio).

## Managing Provider Key Pools

Navigate between **Models** (`models`) and credential pool actions (`/api/corehub/providers/pools`) to check masked keys, rotation state, and fallback behavior without exposing raw secret strings in browser storage.

## Related Documentation

- [Provider Status](/web/provider-status)
- [Provider API](/api/provider-api)
- [OpenAI Compatibility](/gateway/openai-compat)
