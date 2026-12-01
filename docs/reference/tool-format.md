---
title: Tool Format Reference
description: AnyAgentTool TypeBox schemas, COREBLOW_OPENAI_TOOLS shapes, plugin tool namespacing (${pluginId}__${toolName}), and result blocks in CoreBlow.
---

# Tool Format Reference

CoreBlow defines agent tools uniformly with **TypeBox** JSON Schema objects (`@mariozechner/pi-agent-core` / `@coreblow/plugin-sdk`), enabling identical schema validation across native ReAct runs, `POST /tools/invoke`, `tool_describe`, and MCP `tools/list`.

## Standard Tool Definition (`AnyAgentTool`)

```ts
import { Type } from "typebox";

export const statusCheckTool = {
  name: "workspace_ping",
  label: "Workspace Ping",
  description: "Verify workspace accessibility and return status metadata.",
  parameters: Type.Object({
    target: Type.String({ description: "Relative subdirectory to inspect." }),
  }),
  execute: async (_toolCallId: string, args: { target: string }) => ({
    content: [{ type: "text" as const, text: `Checked ${args.target}` }],
    details: { target: args.target, ok: true },
  }),
};
```

## Namespacing & MCP Export Rules

- **Native built-in tools (`COREBLOW_OPENAI_TOOLS`)**: `75` top-level tools using canonical snake_case identifiers (`read_file`, `execute_code`, `memory_search`, `pr_workflow`).
- **Plugin tools over MCP (`src/mcp/plugin-tools-handlers.ts`)**: Exported with deterministic double-underscore collision namespacing (`${pluginId}__${name}`) so independent extensions never shadow each other.

## Related Documentation

- [Custom Tools Guide](/tools/custom-tools)
- [MCP Bridge & Plugin Tools](/tools/mcp-tools)
- [Tool API](/api/tool-api)
