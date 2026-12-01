---
title: Memory Debugging
description: Diagnose Cory SQLite WAL/FTS5 indexing issues, inspect USER.md/MEMORY.md/CONSTRAINTS.md paths, resolve pending dialectic proposals, and debug RAG retrieval.
---

# Memory Debugging

Diagnose missing search hits, stale FTS5 indexes, rejected Zone 0 memory proposals, and embedding fallback behavior across Cory (`src/memory/cory.ts`) and CoreBlow's `RAGPipeline`.

## Rebuilding & Verifying the SQLite Index

Cory stores canonical records in Markdown (`USER.md`, `MEMORY.md`, `CONSTRAINTS.md`, `daily/YYYY-MM-DD.md`) and derives a disposable SQLite `WAL` + `FTS5`/BM25 search index:

```bash
# Re-index all workspace and Cory Markdown memory files cleanly
coreblow memory index --force

# Test hybrid lexical + vector recall scores directly
coreblow memory search "CoreFlow deterministic PR gates"
```

Because SQLite files are disposable indexes regenerated from Markdown sources, deleting or rebuilding a corrupted `.db` file never destroys canonical memories.

## Inspecting Knowledge Scribe Audit Paths & Proposals

Query CoreHub/Cory diagnostic routes when memories appear missing or filtered:

- `GET /api/corehub/memory-wiki`: Exposes `auditPanel` containing exact resolved paths for `USER.md`, `MEMORY.md`, and `CONSTRAINTS.md`, plus active compiled wiki pages.
- `GET /api/cory/layers`: Inspects per-layer item counts (`identity`, `durable`, `episodic`, `constraint`).
- **Pending Proposals**: Zone 0 (`public`) turns queue inferred facts into `PendingMemoryProposal` rather than mutating private files automatically; inspect and approve or dismiss queued items cleanly via `POST /api/cory/proposals/<id>`.

## Checking Embedding Circuit Breakers

If semantic vector scores drop to lexical BM25 fallback alone, inspect `src/memory/embedding-circuit-breaker` logs via `coreblow logs --follow` or verify local Ollama embeddings are reachable when running offline.

## Related Documentation

- [Cory 4-Layer Memory](/concepts/memory)
- [Memory Architecture Design](/design/memory-architecture)
- [Agent Debugging](/debug/agent-debug)
