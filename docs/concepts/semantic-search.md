---
title: Semantic Search
description: Bilingual query expansion, BM25 lexical matching, Reciprocal Rank Fusion (RRF), and unified hybrid memory recall across Cory and sessions.
---

# Semantic Search

Semantic search in CoreBlow pairs query expansion (`src/memory/query-expansion.ts`), BM25 full-text scoring (`src/memory/bm25.ts`), dense cosine similarity, and Reciprocal Rank Fusion (`rrf.ts`) into `unifiedHybridRecall` (`src/memory/dialectic-user-model.ts`).

## Bilingual Query Expansion & Decomposition

Before scoring candidates, `expandWithSynonyms` and `decomposeQuery` normalize queries across technical abbreviations (`ts` -> `typescript`, `js` -> `javascript`, `ml` -> `machine learning`, `db` -> `database`, `api`), strip English/Indonesian stop words (`STOP_WORDS_EN`, `STOP_WORDS_ID`), and expand synonyms cleanly.

## Unified Hybrid Recall (`unifiedHybridRecall`)

Querying `/api/cory/search` or invoking `memory_search` aggregates hits seamlessly from three local sources:

1. **Cory 4-Layer Memory (`cory_memory`)**: `USER.md`, `MEMORY.md`, `CONSTRAINTS.md`, and `daily/*.md` items isolated by `userScope` and `workspaceId`.
2. **Dialectic User Profile (`dialectic_profile`)**: Active operator-approved traits and active project dimensions (`communication_style`, `tech_stack`, `active_projects`, `hard_constraints`).
3. **Unified Session Store (`session_store`)**: Recent cross-channel session summaries and active decisions.

## Reciprocal Rank Fusion (`k = 60`)

`fuseVectorAndKeyword` combines ranked vector and keyword candidate sets via `1 / (k + rank)`, ensuring exact identifiers (file paths, function names, SHA hashes) rank alongside semantic paraphrases.

## Related Documentation

- [Vector Search](/concepts/vector-search)
- [RAG Pipeline Architecture](/concepts/rag)
- [Search API](/api/search-api)
