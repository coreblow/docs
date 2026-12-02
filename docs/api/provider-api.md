---
title: Provider API
description: Model provider catalog RPCs, OpenAI-compatible inference adapters, credential pooling, and local runtime discovery in CoreBlow.
---

# Provider API

The CoreBlow Provider API normalizes model discovery, credential rotation, streaming completions, embeddings, and local model runtimes behind unified Gateway endpoints and WebSocket RPCs.

## Model Catalog & Pool Endpoints

- **WebSocket `models.list`** (`operator.read` scope): Returns `{ models, defaultModel }` across all configured providers, including resolved `agents.defaults.model.primary`.
- **HTTP `GET /v1/models`**: Exposes OpenAI-compatible model descriptors for external SDK clients and IDE bridges.
- **HTTP `GET /api/corehub/providers/pools`**: Reports active credential pools and masked API key status (`maskApiKey`), paired with `POST`/`DELETE /api/corehub/providers/*` for dynamic key rotation management.
- **HTTP `GET /v1/embeddings`**: Generates dense vector embeddings using configured embedding providers or local Ollama endpoints (`defaultEmbeddingModel`).

## Multi-Provider Fallback & Cooldowns

Providers declare capability flags (context window, image input limits, tool calling, reasoning tags) and failover ordering in `coreblow.json`:

1. Requests target `agents.defaults.model.primary` or explicit `model` overrides passed on `/v1/chat/completions`, `/v1/responses`, or `chat.send`.
2. Transient `429` or `5xx` responses place the active credential profile into timed cooldown and rotate to another key in the pool before advancing down `model.fallbacks`.

## Local & Sovereign Backends

Local runtimes such as Ollama (`http://127.0.0.1:11434`), vLLM, LM Studio, and SGLang auto-register when reachable (`autoDiscoverRuntimeEndpoints`) and run seamlessly in full offline mode.

## Related Documentation

- [OpenAI Compatibility](/user-guide/gateway/http-and-openai-api)
- [Model Explorer](/user-guide/web-control-ui)
- [Provider Status](/user-guide/web-control-ui)
