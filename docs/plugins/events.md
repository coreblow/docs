---
title: Plugin Events & Gateway Telemetry
description: Emitting agent events, Gateway presence updates, and webhook integrations cleanly from CoreBlow plugins.
---

# Plugin Events & Gateway Telemetry

CoreBlow plugins participate cleanly in real-time control-plane observability (`src/plugins/agent-event-emission.ts` and Gateway event streams) without bypassing scoped transport guards.

## Agent & Gateway Event Streams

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

## Channel Notifications & MCP Event Bridges

MCP channel servers (`src/mcp/channel-bridge.ts`) translate inbound channel events into typed Gateway/MCP notifications (`notifications/coreblow/channel` and `notifications/coreblow/channel/permission_request`).

## Related Documentation

- [Plugin Hooks](/plugins/hooks-plugin)
- [Hooks Concept](/guides/automation/hooks)
- [Event Format Reference](/reference/event-format)
