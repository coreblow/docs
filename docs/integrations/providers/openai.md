---
title: "OpenAI Provider"
description: "Configure OpenAI GPT-4o, GPT-5.4, and o3 reasoning models via OPENAI_API_KEY in CoreBlow."
read_when:
  - Setting up OpenAI GPT and reasoning models via OPENAI_API_KEY
---

# OpenAI Provider

CoreBlow supports OpenAI Chat Completions, Responses API, embeddings, vision inputs, and speech models (`extensions/openai`, `src/providers/openai.ts`, and `CLOUD_PROVIDER_ENV_KEYS`).

## Configuration & Model Selection

Export `OPENAI_API_KEY` and select your preferred OpenAI model cleanly with `coreblow model` or `~/.coreblow/coreblow.json`:

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "openai/gpt-4o",
        fallbacks: ["openai/gpt-4o-mini", "openai/o3-mini"]
      }
    }
  }
}
```

## Credential Pooling & Embeddings

Register multiple OpenAI keys in credential pools (`src/providers/credential-pool.ts`) for automatic `429` cooldown rotation, and optionally set `"embeddingBackend": "openai"` on `RAGPipeline` for semantic vector indexing alongside Cory SQLite `FTS5`.

## Related Documentation

- [Azure OpenAI (Microsoft Foundry)](/integrations/providers/bedrock-and-azure)
- [OpenAI HTTP Compatibility](/user-guide/gateway/http-and-openai-api)
- [Model Providers Overview](/integrations/providers)
