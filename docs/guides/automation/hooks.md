---
title: Workspace Hooks & Typed Plugin Lifecycle Hooks
description: Trigger internal HOOK.md handlers on command, session, agent:bootstrap, gateway:startup (BOOT.md), and message events, or subscribe to typed plugin hooks safely.
read_when:
  - Adding event-driven internal workspace hooks via HOOK.md and handler.ts
  - Running automated startup checklists via BOOT.md on gateway:startup
  - Subscribing plugins to before_prompt_build, llm_input, llm_output, or agent_end
---

# Workspace Hooks & Typed Plugin Lifecycle Hooks

CoreBlow splits internal automation hooks cleanly into two layers: lightweight **internal workspace hooks** (`src/hooks/internal-hooks.ts`) and typed **plugin lifecycle hooks** (`src/plugins/types.ts`).

## Internal Workspace Hooks (`InternalHookEventType`)

Register local project or bundled hooks (`src/hooks/bundled/`) using a `HOOK.md` manifest alongside `handler.ts`. Hooks dispatch cleanly across five core event families:

| Event Scope | Trigger Points | Example Usage |
| --- | --- | --- |
| `command` | CLI or slash commands (`/new`, `/clear`, `/reset`) | Custom workspace cleanup on `/reset` |
| `session` | Session creation, resume, compaction, teardown | Archiving session metadata automatically |
| `agent` (`agent:bootstrap`) | Context assembly (`AgentBootstrapHookContext`) | Dynamically adjusting `bootstrapFiles` |
| `gateway` (`gateway:startup`) | Daemon boot (`BOOT.md` checklist) | Verifying environment health or warming caches |
| `message` | Inbound `received` and outbound `sent` frames (`MessageReceivedHookContext` / `MessageSentHookContext`) | Structured channel logging or custom enrichment |

## Typed Plugin Lifecycle Hooks

Tier A plugins built on `@coreblow/plugin-sdk` register strongly typed listeners through `api.on(...)`:

- `before_prompt_build` — append deterministic context before prompt assembly.
- `llm_input` / `llm_output` — observe normalized provider request/response payloads without mutating user secrets.
- `agent_end` / `subagent_ended` — trigger post-turn audits, telemetry flushes, or cleanup actions.

Every plugin hook executes inside `containPluginExecution` fault-containment boundaries so unhandled hook exceptions are logged safely without crashing active user conversations.

## Related Documentation

- [Webhooks & Inbound Triggers](/guides/automation/webhooks)
- [MCP Bridge & Plugin Architecture](/user-guide/mcp-and-plugins)
- [Hooks Reference](/reference/api/cli-and-sdk)
