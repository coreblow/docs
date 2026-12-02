---
title: "MCP Tools & Sovereign Bridge"
description: "coreblow mcp serve, plugin-tools-serve (${pluginId}__${toolName}), 6-tool Sovereign Microkernel MCP Bridge, and notifications/coreblow/* events."
read_when:
  - Exposing CoreBlow tools over coreblow mcp serve and Sovereign Bridge
---

# MCP Tools & Sovereign Bridge

CoreBlow acts as both an **MCP Server** (exposing built-in and plugin tools to external IDE/agent clients) and a **Governed MCP Client** (connecting external stdio/HTTP MCP servers cleanly into CoreBlow turns).

## Exposing CoreBlow Tools over MCP (`src/mcp/`)

| Entry Point | Purpose |
| :--- | :--- |
| `coreblow mcp serve` (`coreblow-tools-serve.ts`) | Exposes all `75` native CoreBlow tools (`COREBLOW_OPENAI_TOOLS`) over stdio JSON-RPC |
| `plugin-tools-serve.ts` | Exposes active plugin tools with collision-free `${pluginId}__${toolName}` namespacing |
| `sovereign-mcp-bridge.ts` | Exposes `6` kernel tools (`cory_memory_recall`, `cory_evoloop_distill`, `decision_router_resolve`, `war_room_orchestrate`, `pr_workflow_evaluate`, `sovereign_release_audit`) |
| `channel-bridge.ts` | Bridges channel permission and inbox events via `notifications/coreblow/channel` and `notifications/coreblow/channel/permission_request` |

## Connecting External MCP Servers

Register external MCP tool servers cleanly via CLI or the Control UI **MCP** tab (`/api/corehub/mcp/servers`):

```bash
coreblow mcp list
```

Large external MCP toolsets are deferred behind **Cache-Preserving 3-Bridge Tool Search** (`tool_search`, `tool_describe`, `tool_call`) gated by `createToolSearchAuthorizer`.

## Related Documentation

- [Native MCP Bridge](/user-guide/mcp-and-plugins)
- [Function Calling & Tool Search](/user-guide/tools-and-skills)
- [Web Extension & MCP Manager](/user-guide/web-control-ui)
