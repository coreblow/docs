---
title: Contexts & Trust Isolation
description: How CoreBlow isolates workspace files, session keys, TrustZones, Cory scopes, and prompt-cache startup snapshots across turns.
---

# Contexts & Trust Isolation

In CoreBlow, **context** encompasses both what enters the model prompt and the security boundary governing who is allowed to read or mutate workspace memory.

## Context Layers Assembled Per Turn

1. **Workspace Identity Files**: `AGENTS.md`, `SOUL.md`, `IDENTITY.md`, `USER.md`, `TOOLS.md`, and workspace guidelines injected according to agent configuration.
2. **Startup Memory Snapshot (`CoryStartupSnapshot`)**: Captured once when a session begins so upstream prompt KV caches remain intact even as new episodic facts are written during the session.
3. **Runtime Context Sections**: Explicit `## Current Date & Time` (`userTimezone`), paired node capabilities (`NODE_*` commands), and active `/goal` / Kanban contract instructions.
4. **Verified EvoLoop Blueprints**: Matched `verified_active` `SKILL.md` instructions injected cleanly via `evaluatePreLlmCallHook`.

## Scope & TrustZone Partitioning

Every Cory lookup and session queue passes explicit `CoryScope` parameters (`userScope`, `workspaceId`, `trustZone`: `"operator" | "authenticated" | "public"`). External direct messages default to `session.dmScope: "per-channel-peer"` while public group channels (`Zone 0`) are strictly prevented from writing directly into private `USER.md` or durable `MEMORY.md` records.

## Related Documentation

- [System Prompts](/concepts/system-prompts)
- [Context Window Management](/concepts/context-window)
- [Session Management](/concepts/sessions)
