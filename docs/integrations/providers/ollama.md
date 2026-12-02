---
title: "Ollama Local Provider"
description: "Run CoreBlow 100% locally with automatic Ollama /api/tags discovery, OLLAMA_HOST support, local embeddings, and Daybreak sovereign fallback."
read_when:
  - Running local Ollama weights with /api/tags auto-discovery
---

# Ollama Local Provider

CoreBlow integrates natively with **Ollama** (`extensions/ollama`, `src/providers/ollama.ts`, and `probeLocalOllamaModels` in `src/agents/live-model-discovery.ts`) for air-gapped local execution, embeddings (`embeddingBackend: "ollama"`), and sovereign Daybreak fallback.

## Zero-Config Loopback Auto-Discovery

Start Ollama on default port `11434` (or set `OLLAMA_HOST` / `OLLAMA_BASE_URL` or `models.providers.ollama.baseUrl`). CoreBlow probes `/api/tags` automatically during `coreblow model`, `coreblow models status`, and Web Control UI `Models` loading:

```bash
# Pull local coding & reasoning weights
ollama pull qwen3:32b

# Run offline or configure as primary model
coreblow model
```

## Sovereign Config & Daybreak Fallback

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "ollama/qwen3:32b",
        fallbacks: ["ollama/qwen2.5-coder"]
      }
    }
  }
}
```

Even when using cloud primaries, `Adaptive Decision Router` (`src/providers/decision-router.ts`) routes `local` tier turns and Daybreak fallback chains cleanly to Ollama whenever cloud quotas exhaust.

## Related Documentation

- [Local Models Guide](/integrations/providers/local-models)
- [Offline Mode](/user-guide/offline-mode)
- [Embeddings](/user-guide/memory-and-rag)
