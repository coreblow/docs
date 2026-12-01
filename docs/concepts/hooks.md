---
title: Hooks Concept
description: Event-driven internal hooks (src/hooks/internal-hooks.ts) and typed plugin lifecycle hooks (before_prompt_build, llm_input, llm_output, agent_end) in CoreBlow.
---

# Hooks Concept

CoreBlow separates event automation into two clean hook layers: **internal workspace hooks** (`src/hooks/internal-hooks.ts`) for commands/sessions/messages, and **typed plugin hooks** (`src/plugins/types.ts`) for prompt assembly, LLM telemetry, and compaction.

## Internal Workspace Hooks (`InternalHookEventType`)

Internal hooks run lightweight handlers registered via `HOOK.md` + `handler.ts` under workspace or bundled hook directories (`src/hooks/bundled/`):

- `command`: Triggered by CLI or slash command invocations (`/new`, `/clear`, `/reset`).
- `session`: Tracks session startup, resume, compaction, and cleanup.
- `agent`: Includes `agent:bootstrap` (`AgentBootstrapHookContext`) mutating startup `bootstrapFiles`.
- `gateway`: Includes `gateway:startup` (`BOOT.md` checklist execution).
- `message`: Tracks `received` and `sent` channel message events (`MessageReceivedHookContext`, `MessageSentHookContext`).

## Typed Plugin Lifecycle Hooks

Extensions built above `@coreblow/plugin-sdk` subscribe cleanly using `api.on(...)` across `before_prompt_build`, `llm_input`, `llm_output`, `agent_end`, and `subagent_ended` — wrapped inside `containPluginExecution` fault-containment boundaries so hook failures never crash turns.

## Related Documentation

- [Hooks Reference](/reference/hooks-reference)
- [Plugin Hooks API](/plugins/hooks-plugin)
- [BOOT.md Template](/reference/templates/BOOT)
