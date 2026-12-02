---
title: "Plugin Hooks, Events, Middleware & Slash Commands"
description: "Subscribe to typed lifecycle hooks (before_prompt_build, llm_input, llm_output, agent_end), emit events, add Gateway middleware, and register commands."
read_when:
  - Hooking into agent prompt construction or turn completion
  - Registering custom slash/CLI commands via api.registerCommand
---

# Plugin Hooks, Events, Middleware & Slash Commands

Subscribe to typed lifecycle hooks (before_prompt_build, llm_input, llm_output, agent_end), emit events, add Gateway middleware, and register commands.

## Plugin Hooks API

CoreBlow's plugin hook API (`src/plugins/types.ts`) gives extensions typed extension points across prompt assembly, model invocation, tool results, compaction, and agent completion.

### Core Agent & LLM Lifecycle Hooks

| Hook Name | Execution Stage | Typical Use |
| :--- | :--- | :--- |
| `before_prompt_build` | Before assembling system/turn prompt | Inject scoped dynamic instructions safely |
| `llm_input` | Immediately prior to provider dispatch | Record model telemetry or enforce input audits |
| `llm_output` | On completion/delta return | Capture token usage and model timing metrics |
| `agent_end` | After turn settles (`executor.ts`) | Emit telemetry or trigger post-turn persistence |
| `subagent_ended` | When delegated child run completes | Aggregate subagent metrics or clean up state |

### Example Typed Hook Registration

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

## Plugin Events & Gateway Telemetry

CoreBlow plugins participate cleanly in real-time control-plane observability (`src/plugins/agent-event-emission.ts` and Gateway event streams) without bypassing scoped transport guards.

### Agent & Gateway Event Streams

Extensions running inside the Gateway process can observe structured session and run transitions via lifecycle hooks (`llm_input`, `llm_output`, `agent_end`, `subagent_ended`) and emit telemetry metrics (`diagnostics-otel`, `diagnostics-prometheus`).

```ts
import { definePluginEntry } from "coreblow/plugin-sdk/plugin-entry";

export default definePluginEntry({
  id: "otel-bridge",
  register(api) {
    api.on("llm_output", async (event) => {
      api.logger.debug(`Model tokens recorded for session ${event.sessionId ?? "n/a"}`);
    });
  },
});
```

### Channel Notifications & MCP Event Bridges

MCP channel servers (`src/mcp/channel-bridge.ts`) translate inbound channel events into typed Gateway/MCP notifications (`notifications/coreblow/channel` and `notifications/coreblow/channel/permission_request`).

## Plugin Tool-Result Middleware

Extensions can inspect, normalize, or sanitize tool outputs before they enter LLM context windows using CoreBlow's tool-result middleware pipeline (`src/plugins/agent-tool-result-middleware.ts`).

### How Tool-Result Middleware Works

When an agent invokes native tools, plugin tools, or MCP bridges:

1. CoreBlow's `SecretRedactor` scrubs API keys, Bearer headers, and private keys deterministically first.
2. Registered plugin middleware receives typed result blocks with size metadata (`truncation` guards prevent oversized outputs from overflowing context).
3. Modified payloads flow cleanly back to `CognitiveCoordinator` while preserving structured `details` metadata for Web Control UI rendering.

### Fault & Latency Guardrails

Tool middleware runs inside timeout-monitored boundaries tracked by `PluginPerfMonitor` (`src/plugins/perf-monitor.ts`) and cannot leak unredacted secrets across Trust Zones (`ASI02`).

## Plugin Commands & CLI Registration

Plugins can extend both interactive chat (`TUI`, Web Control UI `chat` autocomplete, and messaging channels) and the terminal `coreblow` CLI through `@coreblow/plugin-sdk`.

### Registering Interactive Slash Commands (`api.registerCommand`)

Commands registered with `api.registerCommand` appear dynamically in Gateway `commands.list` payloads alongside built-in `COREBLOW_SLASH_COMMANDS`:

```ts
import { definePluginEntry } from "coreblow/plugin-sdk/plugin-entry";

export default definePluginEntry({
  id: "ops-helper",
  register(api) {
    api.registerCommand({
      name: "deploy-status",
      description: "Inspect recent rollout status cleanly.",
      acceptsArgs: true,
      handler: async (ctx) => ({
        text: `Checking target: ${ctx.args?.trim() || "default"}`,
      }),
    });
  },
});
```

### Registering Terminal CLI Subcommands

Channel and tooling plugins (such as voice-call or diagnostics extensions) can register terminal subcommands during plugin setup so operators run `coreblow <plugin-cmd>` cleanly without external wrapper scripts.

## Related Documentation

- [Hooks Signature Reference](/reference/api/cli-and-sdk)
- [Event Wire Format](/reference/formats/events-health-logs-metrics)
