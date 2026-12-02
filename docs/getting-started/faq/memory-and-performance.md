---
title: "FAQ: Memory, Recall & Performance"
description: Fix empty Cory memory searches, embedding dimension mismatches, slow turns, context bloat, and high disk usage.
read_when:
  - Debugging empty memory_search results or embedding mismatches
  - Reducing TTFB latency, token burn, or ~/.coreblow disk usage
---

# FAQ: Memory, Recall & Performance

## Why does Cory semantic search (`memory_search`) miss results or return empty?
1. Check memory status and workspace files:
   ```bash
   coreblow memory status
   coreblow memory search "architecture decisions"
   ```
2. Verify your embedding provider (`openai`, `google`, `mistral`, `voyage`, or local `ollama` embeddings) is authenticated cleanly. If you changed embedding models, vector dimensions changed—run a clean reindex (`coreblow memory index --force`).
3. Remember **Dialectic Trust Zones**: messages from public Zone `0` channels cannot silently mutate durable private `MEMORY.md` / `USER.md` state without operator review (`PendingMemoryProposal`).

## Why are agent turns slow or burning excessive tokens?
1. **Audit bootstrap context sizes:** Large `AGENTS.md`, `SOUL.md`, or `TOOLS.md` workspace files (capped at `2 MiB` max) inject on every normal turn. Keep instructions tight and pass `--light-context` on frequent `coreblow cron` tasks.
2. **Compact active sessions:** Use `/compact` (or enable automatic session compaction) instead of replaying huge histories.
3. **Debounce chat bursts:** Configure `messages.inbound.debounceMs` so multi-message user bursts combine into one model request (`DEFAULT_MAX_TRACKED_KEYS = 2048`).
4. **Separate network from inference latency:** Run `coreblow doctor --net` and `corebench rtt` (`coreblow/corebench`) to measure Gateway RTT separately from LLM generation speed.

## How do I prevent unbounded disk or log growth?
CoreBlow caps log files automatically (`src/logging/logger.ts`), limits inbound media (`6 MiB` image, `16 MiB` audio/video, `100 MiB` document), and uses `--prune` rules in `coreblow sessions`. Periodically clean temporary Playwright downloads or old exported trajectories (`~/.coreblow/media/`).

## Related Pages

- [Cory 4-Layer Memory & RAG](/user-guide/memory-and-rag)
- [Backups & Performance Tuning](/guides/operations/backup-and-performance)
- [Profiling & Resource Bounds](/guides/observability/profiling-and-resources)
