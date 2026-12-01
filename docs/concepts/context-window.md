---
title: Context Window Management
description: Prompt budget management, 3-stage zero-stall compaction, 128 KB history bounds, and immutable constraint preservation in CoreBlow.
---

# Context Window Management

CoreBlow treats the model context window as a finite, cache-sensitive budget — keeping system instructions stable, bounding tool output noise, and compacting aging turns cleanly before overflow occurs.

## Budgeting & Size Bounds

- **Curated root memory budgets (`cory.ts`)**: Cory bounds curated bootstrap files cleanly (`USER.md`: `1375` chars, `MEMORY.md`: `2200` chars, `CONSTRAINTS.md`: `1500` chars) so identity and guardrails consume a predictable slice of every session.
- **Single-message cap (`chat.history`)**: History hydration limits individual retrieved messages at `128 KB` (`CHAT_HISTORY_MAX_SINGLE_MESSAGE_BYTES`) to prevent oversized tool dumps from exhausting turn headroom.
- **Provider fallbacks**: If a session hits context exhaustion mid-turn, adaptive routing can compact and retry or fail over cleanly across `agents.defaults.model.fallbacks`.

## 3-Stage Zero-Stall Compaction & Governance Tags

Both manual compaction (`/compact`, `sessions.compact`) and automatic threshold compaction (`prepareZeroStallCompaction` + `MemoryCompactor`) protect critical state:

1. Preserve the active human request, system tool definitions hash (`toolDefinitionsHash`), and protected `fact` / `preference` entries.
2. Summarize older conversational turns concisely while flushing durable decisions to `KnowledgeScribe` wiki notes and `daily/` logs.
3. Re-inject all `CONSTRAINTS.md` rules marked `**(immutable)**` verbatim so safety constraints never degrade over long-running CoreFlow sessions.

## Related Documentation

- [Memory Architecture Design](/design/memory-architecture)
- [Contexts](/concepts/contexts)
- [Session Management](/concepts/sessions)
