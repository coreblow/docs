---
title: Embedding Providers
description: Configure local, Ollama, OpenAI, and Hugging Face embedding backends across Cory memory and RAGPipeline in CoreBlow.
---

# Embedding Providers

CoreBlow generates dense `Float32Array` embeddings across both `CorySearchIndex` (`src/memory/embeddings.ts`) and `RAGPipeline` (`src/rag/rag-pipeline.ts`), pairing vector search cleanly with SQLite `FTS5` lexical matching.

## Supported Embedding Backends (`embeddingBackend`)

| Backend | Network Required | Recommended Setup |
| :--- | :--- | :--- |
| `local` | None | Deterministic zero-config offline vector mode |
| `ollama` | Localhost (`11434`) | Local semantic weights (`nomic-embed-text`, `bge-m3`) |
| `openai` | HTTPS (`OPENAI_API_KEY`) | Cloud `/v1/embeddings` endpoint |

Gateway clients can also invoke `POST /v1/embeddings` directly through OpenAI-compatible HTTP routing (`src/gateway/server-http.ts`).

## Fault Isolation & Re-Indexing

`src/memory/embedding-circuit-breaker.ts` isolates slow or unreachable embedding providers cleanly so conversational turns degrade smoothly to pure SQLite `FTS5` / BM25 recall instead of blocking. Run `coreblow memory index --force` after changing active embedding models or dimensions.

## Related Documentation

- [Embeddings Concept](/user-guide/memory-and-rag)
- [RAG Pipeline Architecture](/user-guide/memory-and-rag)
- [Ollama Local Provider](/providers/ollama)
