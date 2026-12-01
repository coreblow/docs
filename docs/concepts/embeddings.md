---
title: Embeddings
description: Configure local deterministic, Ollama, or OpenAI embedding backends and embedding circuit breakers in CoreBlow.
---

# Embeddings

CoreBlow converts memory entries and document chunks into dense `Float32Array` vectors (`src/memory/embeddings.ts`) to power semantic recall alongside SQLite `FTS5` lexical matching.

## Supported Embedding Backends (`embeddingBackend`)

Configure vector generation per environment with zero vendor lock-in:

- **`local` (Zero-config offline fallback)**: Lightweight deterministic hashing/local embedding mode usable with zero network access or API keys.
- **`ollama` (Sovereign local models)**: Connects to loopback Ollama (for example `nomic-embed-text` or `bge-m3` on `http://127.0.0.1:11434`) for high-quality local embeddings in offline workspaces.
- **`openai` (Cloud API)**: Calls configured OpenAI-compatible `/v1/embeddings` endpoints when cloud precision is desired.

## Embedding Circuit Breaker & Resilience

`src/memory/embedding-circuit-breaker.ts` protects Gateway turn latency from stalling if an upstream or local embedding endpoint becomes unavailable:

- Consecutive embedding failures open the circuit briefly so turns never time out waiting for vector RPCs.
- During circuit open intervals or dimension mismatches (`embeddingDims`), `CoryRetriever` and `HybridSearch` automatically degrade cleanly to pure SQLite `FTS5` / BM25 lexical recall.

## Managing Re-Indexing

After changing your active embedding model or `embeddingDims`, run `coreblow memory index --force` to recompute stored chunk vectors consistently.

## Related Documentation

- [Vector Search](/concepts/vector-search)
- [RAG Pipeline Architecture](/concepts/rag)
- [Offline Mode](/offline-mode)
