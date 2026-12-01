---
title: System Prompts
description: Deterministic system prompt assembly in CoreBlow — workspace identity templates, tool schemas, userTimezone sections, and prompt-cache preservation.
---

# System Prompts

CoreBlow constructs deterministic system prompts (`src/agents/system-prompt.ts`) from modular workspace files, curated Cory snapshots, enabled tool schemas, and active runtime context — keeping static prefixes stable for upstream KV prompt caching.

## Standard System Prompt Structure

A full agent turn prompt assembles sections in predictable order:

1. **Identity & Soul**: Workspace `SOUL.md`, `IDENTITY.md`, and agent-specific instructions.
2. **Repository & Tool Rules**: `AGENTS.md`, `TOOLS.md`, `CONSTRAINTS.md`, and effective tool policy schemas (`tools.effective`).
3. **Runtime Timezone (`buildTimeSection`)**: Injects `## Current Date & Time` (`Time zone: <userTimezone>`) when configured so relative scheduling and logs stay accurate without shifting timestamps every second.
4. **Startup Cory Snapshot & Matched Skills**: Stable identity/durable memory (`USER.md` / `MEMORY.md`) plus matched `verified_active` EvoLoop `SKILL.md` entries.

## Prompt Cache Stability & Subagent Slimming

- Mid-session memory writes flush immediately to SQLite WAL / Markdown files on disk without mutating the active turn's system prompt string.
- Subagent sessions and minimal tool profiles omit redundant onboarding sections automatically so background CoreFlow workers stay fast and token-efficient.

## Related Documentation

- [Prompt Engineering](/concepts/prompt-engineering)
- [Date & Time Handling](/date-time)
- [Workspace Templates](/reference/templates/SOUL)
