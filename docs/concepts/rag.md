---
title: RAG Pipeline Architecture
description: Full CoreBlow Retrieval-Augmented Generation pipeline — DocumentLoader, RecursiveChunker, EmbeddingProvider, HybridSearch RRF, and MMR reranking.
---

# RAG Pipeline Architecture

The `rag-runtime` microkernel service wraps `RAGPipeline` (`src/rag/rag-pipeline.ts`) to ingest workspace documents, compute embeddings, fuse lexical and dense matches via Reciprocal Rank Fusion (RRF), and return diversity-reranked context blocks bounded by `maxContextTokens`.

## End-to-End Ingestion & Query Stages

`RAGPipeline` connects five specialized modules:

1. **DocumentLoader (`document-loader.ts`)**: Loads Markdown, TypeScript/code, configuration, and structured text files cleanly while respecting workspace exclusions.
2. **RecursiveChunker (`recursive-chunker.ts`)**: Splits long documents along semantic section boundaries and prepends parent Markdown heading context (`context: string[]`) to every chunk so fragments remain self-explanatory.
3. **EmbeddingProvider (`src/memory/embeddings.ts`)**: Generates normalized `Float32Array` vectors via `local`, `ollama`, or `openai` backends with automatic circuit-breaker fallback.
4. **HybridSearch + RRF (`src/memory/hybrid-search.ts` & `src/memory/rrf.ts`)**: Merges BM25 keyword scores and cosine vector scores without requiring tuned linear weights.
5. **MMR Reranking (`src/memory/mmr.ts`)**: Applies Maximal Marginal Relevance (`mmrLambda`) to balance query relevance against chunk diversity before assembling `contextText`.

## Inspection & Runtime Metrics

Query `RAGPipeline.stats()` (or inspect the `rag-runtime` health check in `coreblow status --deep`) to confirm `totalDocuments`, `totalChunks`, active `embeddingProvider`, and `fusionMode`.

## Related Documentation

- [Embeddings](/concepts/embeddings)
- [Semantic Search](/concepts/semantic-search)
- [Vector Search](/concepts/vector-search)
