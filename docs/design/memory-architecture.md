---
title: Memory Architecture Design
description: Architecture of Cory 4-layer Markdown + SQLite WAL/FTS5 memory, Dialectic User Model, Knowledge Scribe wiki, RAGPipeline, and zero-stall compaction.
---

# Memory Architecture Design

Cory (`src/memory/cory.ts`) is CoreBlow's zero-cloud, local-first memory subsystem. Every memory record stays human-inspectable in canonical Markdown while fast indexed retrieval runs over disposable local SQLite `WAL` tables (`FTS5`/BM25 + vector similarity).

## Four-Layer Memory Hierarchy (`CoryMemoryLayer`)

| Layer | Canonical Location | Trust & Prompt Stability |
| :--- | :--- | :--- |
| `identity` | `USER.md` | Zone 1/2 controlled; captured into session startup snapshot |
| `durable` | `MEMORY.md` | Long-term curated preferences, project facts, and architectural choices |
| `constraint` | `CONSTRAINTS.md` | Hard operational guardrails tagged `immutableConstraint: true` |
| `episodic` | `daily/YYYY-MM-DD.md` | Daily session summaries, turn trajectories, and evolving insights |

Zone 0 (`public` / group channel) ingress is strictly barred from silently mutating private `USER.md` or durable `MEMORY.md` records. Instead, inferred user traits enter `DialecticUserModel` (`PendingMemoryProposal` queue in `src/memory/dialectic-user-model.ts`) for explicit operator approval (`/api/cory/proposals/<id>`).

## Hybrid Retrieval, RAG & Prompt-Cache Stability

1. **Startup Snapshot Stability**: Writes persist immediately to disk during a session without mutating the active system prompt mid-flight, preserving upstream LLM KV prompt caches.
2. **Reciprocal Rank Fusion (`rrf.ts` & `RAGPipeline`)**: Fuses lexical BM25 scores (`bm25.ts`) with cosine vector similarity (`embeddings.ts`), expanded synonyms (`query-expansion.ts`), and Maximal Marginal Relevance (`mmr.ts`) diversity reranking.

## Zero-Stall 3-Stage Compaction & Immutable Governance

Before context limits saturate, `MemoryCompactor` (`src/memory/compaction.ts`) and `KnowledgeScribe` (`prepareZeroStallCompaction` in `src/memory/knowledge-scribe.ts`) execute a three-stage workflow: (1) compile structured wiki pages and preserve active human requests, (2) score and prune low-importance aging entries while locking `fact` and `preference` classes, and (3) pin all active `CONSTRAINTS.md` entries with **(immutable)** governance markers so critical safety rules survive unlimited compactions verbatim.

## Related Documentation

- [Cory 4-Layer Memory](/concepts/memory)
- [RAG Architecture](/concepts/rag)
- [Memory Debugging](/debug/memory-debug)
