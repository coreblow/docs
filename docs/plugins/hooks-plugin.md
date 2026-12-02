---
title: Plugin Hooks API
description: Intercept prompt construction (before_prompt_build), LLM telemetry (llm_input, llm_output), and agent completion (agent_end) from CoreBlow plugins.
---

# Plugin Hooks API

CoreBlow's plugin hook API (`src/plugins/types.ts`) gives extensions typed extension points across prompt assembly, model invocation, tool results, compaction, and agent completion.

## Core Agent & LLM Lifecycle Hooks

| Hook Name | Execution Stage | Typical Use |
| :--- | :--- | :--- |
| `before_prompt_build` | Before assembling system/turn prompt | Inject scoped dynamic instructions safely |
| `llm_input` | Immediately prior to provider dispatch | Record model telemetry or enforce input audits |
| `llm_output` | On completion/delta return | Capture token usage and model timing metrics |
| `agent_end` | After turn settles (`executor.ts`) | Emit telemetry or trigger post-turn persistence |
| `subagent_ended` | When delegated child run completes | Aggregate subagent metrics or clean up state |

## Example Typed Hook Registration

```ts
import { definePluginEntry } from "coreblow/plugin-sdk/plugin-entry";

export default definePluginEntry({
  id: "prompt-guard",
  register(api) {
    api.on("before_prompt_build", async (event) => {
      return { appendSystemContext: `Workspace: ${event.workspaceDir ?? "default"}` };
    });
  },
});
```

Hook failures are automatically wrapped by fault-containment guards (`containPluginExecution`) so one broken plugin hook cannot crash active turns.

## Related Documentation

- [Hooks Concept](/guides/automation/hooks)
- [Hooks Reference](/reference/hooks-reference)
- [Plugin Events](/plugins/events)
