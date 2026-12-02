---
title: Hooks Reference
description: Complete reference table for internal hooks (agent:bootstrap, gateway:startup, message:received/sent) and plugin lifecycle hooks (before_prompt_build, llm_input, llm_output, agent_end).
---

# Hooks Reference

Canonical catalog of hook names, contexts, and registration patterns in `src/hooks/internal-hooks.ts` and `src/plugins/types.ts`.

## Plugin Lifecycle Hook Signatures

| Hook Name | Stage | Capabilities |
| :--- | :--- | :--- |
| `before_prompt_build` | Prompt construction | Return `{ appendSystemContext }` or prepend dynamic instructions safely |
| `llm_input` | Pre-inference | Inspect normalized prompt, provider, model, and session metadata |
| `llm_output` | Post-inference | Capture completion payloads, token counts, and timing metrics |
| `agent_end` | Turn completion | Trigger async trajectory logging, metrics flush, or cleanup |
| `subagent_ended` | Child turn completion | Aggregate child outcomes back to parent coordinator |

## Internal Workspace Hooks (`HOOK.md`)

| Event Type & Action | Context Payload |
| :--- | :--- |
| `agent:bootstrap` | `workspaceDir`, `bootstrapFiles`, `cfg`, `sessionKey`, `agentId` |
| `gateway:startup` | `cfg`, `deps`, `workspaceDir` |
| `message:received` | `from`, `content`, `channelId`, `accountId`, `conversationId`, `messageId` |
| `message:sent` | `to`, `content`, `success` |

Manage workspace hooks from the terminal anytime with `coreblow hooks list`, `coreblow hooks check`, and `coreblow hooks enable <name>`.

## Related Documentation

- [Hooks Concept](/guides/automation/hooks)
- [Plugin Hooks API](/plugins/hooks-plugin)
- [CoreBlow Hooks CLI](/cli/hooks)
