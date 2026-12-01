---
title: Cory 4-Layer Memory
description: Local-first Cory 4-layer Markdown + SQLite WAL/FTS5 memory (USER.md, MEMORY.md, CONSTRAINTS.md, daily/), Dialectic User Model, and Knowledge Scribe.
---

# Cory 4-Layer Memory Engine

**Cory** (`src/memory/cory.ts`) is CoreBlow's built-in, zero-cloud, local-first hybrid memory subsystem. Unlike external SaaS memory layers, Cory operates 100% offline using single-writer SQLite WAL + FTS5/BM25 (`< 2ms` recall) paired with human-readable Markdown source files.

## 4-Layer Cognitive Architecture

1. **Identity Layer (`USER.md`)**: Curated user profile, communication style, timezone, and preferred tooling (`charLimit: 1375`).
2. **Durable Layer (`MEMORY.md`)**: Long-lived architectural decisions, repository conventions, and operational facts (`charLimit: 2200`, mirrored cleanly into workspaces).
3. **Constraint Layer (`CONSTRAINTS.md`)**: Hard operational boundaries (`charLimit: 1500`) tagged with `immutableConstraint: true` so compactions never drop active safety guardrails.
4. **Episodic Layer (`daily/YYYY-MM-DD.md`)**: Compact session summaries, daily activity logs, and searchable turn insights.

## Dialectic User Model & Knowledge Scribe

- **Dialectic Trust Zones (`src/memory/dialectic-user-model.ts`)**: Zone 0 (`public` / group) messages cannot silently overwrite private `USER.md` or durable `MEMORY.md` state; inferred signals (`communication_style`, `tech_stack`, `active_projects`, `hard_constraints`) stage in `PendingMemoryProposal` for explicit operator review.
- **Knowledge Scribe & 3-Stage Compaction (`src/memory/knowledge-scribe.ts` & `src/memory/compaction.ts`)**: Compiles browsable wiki topic pages (`architecture`, `decisions`, `constraints`, `workflows`, `daily_log`, `identity`), protects `fact`/`preference` entries in `MemoryCompactor`, and runs `prepareZeroStallCompaction` with **(immutable)** governance tags.

## Managing Cory via CLI & API

```bash
# Inspect and query Cory SQLite FTS5 + vector memory locally
coreblow memory index --force
coreblow memory search "CoreFlow deterministic gates"
```

## Related Documentation

- [Memory Architecture Design](/design/memory-architecture)
- [Memory API](/api/memory-api)
- [Memory Debugging](/debug/memory-debug)
