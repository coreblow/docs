---
title: Native MCP Bridge
description: Live Model Context Protocol (MCP) server (coreblow mcp serve) exposing 75 native tools, ${pluginId}__${toolName} plugin namespacing, and notifications/coreblow/* channel events.
---

# Native MCP Bridge (75 Built-In Tools)

CoreBlow exposes a live **Model Context Protocol (MCP)** server (`src/mcp/coreblow-tools-serve.ts` and `src/mcp/plugin-tools-serve.ts`) providing **`75` built-in native tools** across `12` domain toolsets plus dynamic plugin tools over stdio and JSON-RPC transports.

## Starting the MCP Server

```bash
# Standalone stdio MCP server exposing all 75 native tools
coreblow mcp serve

# Bridge to external MCP servers configured in the Gateway
coreblow mcp list
```

## Plugin Tool Namespacing & Channel Notifications

- **Collision-safe plugin tool names (`plugin-tools-handlers.ts`)**: Installed extension tools exposed over `plugin-tools-serve` use `${pluginId}__${toolName}` namespacing so extensions never collide cleanly.
- **Channel MCP Notifications (`channel-bridge.ts`)**: MCP channel bridges emit structured notifications on `notifications/coreblow/channel` and `notifications/coreblow/channel/permission_request`.
- **Sovereign Microkernel MCP Bridge (`sovereign-mcp-bridge.ts`)**: Exposes `cory_memory_recall`, `cory_evoloop_distill`, `decision_router_resolve`, `war_room_orchestrate`, `pr_workflow_evaluate`, and `sovereign_release_audit`.

## Related Documentation

- [MCP Tools Guide](/tools/mcp-tools)
- [Tool API](/api/tool-api)
- [Function Calling & Tool Search](/concepts/function-calling)
