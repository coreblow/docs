---
title: Vector Search
description: Local Float32Array vector storage, cosine similarity scoring, SQLite WAL persistence, and MMR diversity reranking in CoreBlow.
---

# Vector Search

CoreBlow's vector store (`src/memory/vector-store.ts` and `src/memory/vector-store-persistence.ts`) stores normalized `Float32Array` embeddings on disk alongside metadata and scores top-K semantic matches via `cosineSimilarity`.

## Persistence & Zero-Lock Portability

- **On-disk vector index**: Persisted locally under `~/.coreblow/` so restarting the Gateway never requires re-computing unchanged file embeddings.
- **Scoped filtering**: Queries always filter by `userScope` and `workspaceId` before ranking candidates so workspace memories remain strictly isolated.

## Maximal Marginal Relevance (`mmrRerank`)

In `RAGPipeline`, top vector + BM25 results run through `mmrRerank` (`src/memory/mmr.ts`) parameterized by `mmrLambda`:

- Values near `1.0` emphasize pure query similarity.
- Balanced values discard near-duplicate chunks from adjacent lines in the same file, returning broader context within tight `maxContextTokens` budgets.

## Testing & Verification

Run `coreblow memory search "<query>"` or query `GET /api/cory/search` to inspect combined lexical and vector relevance hits on live local data.

## Related Documentation

- [Embeddings](/concepts/embeddings)
- [Semantic Search](/concepts/semantic-search)
- [Memory Architecture Design](/design/memory-architecture)
