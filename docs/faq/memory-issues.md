---
title: Memory & Recall Issues FAQ
description: Resolve Cory 4-layer memory search misses, embedding model mismatches, and SQLite indexing delays
---

# Memory & Recall Issues FAQ

## Problem
Cory semantic search (`memory_search`) returns empty results, stale chunks, or reports missing embedding credentials.

## Solution
1. Check memory backend health and index state:
   ```bash
   coreblow memory status
   ```
2. Verify an embedding provider/key (OpenAI, Gemini, Voyage, Mistral, or local Ollama/llama.cpp embedding model) is configured and authenticated cleanly—embedding dimensions must match the existing vector index; reindex cleanly if you switch embedding models (`coreblow memory index --force`).
3. Confirm workspace markdown notes (`MEMORY.md`, `memory/*.md`) exist inside the active agent's workspace path (`agents.list[].workspace` or `agents.defaults.workspace`).

## Prevention
Back up SQLite memory indexes cleanly (`coreblow backup create --verify`) and avoid swapping embedding models on an active index without triggering a clean reindex.

## Related Pages
- [Memory Concepts](/concepts/memory) — Cory 4-layer architecture
- [CLI: memory](/cli/memory) — Status, search, and reindexing commands
