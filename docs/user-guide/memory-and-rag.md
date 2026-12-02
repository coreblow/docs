---
title: Cory 4-Layer Memory, RAG & Vector Search
description: Local-first Cory hybrid SQLite WAL/FTS5 memory engine, 4 memory layers, Dialectic Trust Zones, Knowledge Scribe, RAG, embeddings, and debugging.
read_when:
  - Configuring or querying Cory local memory via CLI or tools
  - Setting up embeddings, hybrid BM25 + vector search, or RAG
  - Debugging missing memory_search hits or Dialectic pending proposals
---

# Cory 4-Layer Memory, RAG & Vector Search

**Cory** (`src/memory/cory.ts`) is CoreBlow's zero-cloud, local-first hybrid memory subsystem (`cory-memory` + `rag-runtime` + `cory-knowledge-scribe` microkernel services). It combines single-writer **SQLite WAL + FTS5/BM25** lexical indexing (`< 2ms` recall) and optional dense **vector search** (`sqlite-vec`) over plain Markdown source files stored inside your workspace.

## The 4 Cognitive Memory Layers

| Layer | File / Store | Char Bound | Durability & Protection |
| --- | --- | --- | --- |
| **1. Identity** | `USER.md` | `1375` chars | Curated operator preferences, timezone, coding style; guarded by Trust Zones |
| **2. Durable** | `MEMORY.md` | `2200` chars | Long-lived project facts, architectural decisions, repo conventions |
| **3. Constraint** | `CONSTRAINTS.md` | `1500` chars | Hard operational boundaries (`immutableConstraint: true`—never compacted away) |
| **4. Episodic** | `daily/YYYY-MM-DD.md` | Unbounded log | Chronological turn summaries, decisions, and daily insights indexed in SQLite |

## Dialectic User Model & Trust Zone Governance

In `src/memory/dialectic-user-model.ts`, CoreBlow prevents untrusted public room participants (Trust Zone `0`) from poisoning your private `USER.md`, `CONSTRAINTS.md`, or `MEMORY.md`:

- Inferred preferences (`communication_style`, `tech_stack`, `active_projects`, `hard_constraints`) from lower-trust turns stage into `PendingMemoryProposal` rather than mutating durable files silently.
- **`Knowledge Scribe` (`src/memory/knowledge-scribe.ts`):** Compiles structured browsable wiki pages (`architecture`, `decisions`, `constraints`, `workflows`, `daily_log`, `identity`) while preserving **`(immutable)`** governance tags during 3-stage compaction (`prepareZeroStallCompaction` in `src/memory/compaction.ts`).

## Hybrid RAG & Embedding Configuration

Cory's RAG pipeline combines exact lexical keyword scoring (**FTS5 BM25**) with dense cosine similarity (`sqlite-vec`), fusing hits with Reciprocal Rank Fusion so exact CLI flags and semantic phrasing both rank high:

```json5
{
  agents: {
    defaults: {
      memorySearch: {
        enabled: true,
        provider: "openai", // or "google", "mistral", "voyage", or local "ollama"
      },
    },
  },
}
```

Check [Embedding Providers](/integrations/providers/multimodal-and-embeddings) for supported local and cloud embedding backends.

## Managing & Debugging Memory (`coreblow memory`)

```bash
# Inspect SQLite index health, file count, and active embedding model
coreblow memory status

# Query hybrid recall directly from CLI
coreblow memory search "CoreFlow deterministic gates"

# Force clean reindex (required when switching embedding dimensions/models)
coreblow memory index --force
```

> **Tip:** Never share a single `~/.coreblow` state directory over NFS between two active Gateways—SQLite WAL requires a single active writer host (`replicas: 1`). Always checkpoint cleanly before backing up (`coreblow backup create --verify`).

## Related Guides

- [Agent Workspaces & Bootstrap Files](/user-guide/agent-workspaces)
- [CLI: memory](/cli/memory)
- [Architecture Overview](/user-guide/architecture)
- [FAQ: Memory & Performance](/getting-started/faq/memory-and-performance)
