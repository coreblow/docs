---
title: MCP Sovereign Bridge and Plugin Architecture
description: Connect external stdio/HTTP MCP servers, expose CoreBlow's 75 native tools via coreblow mcp serve, and understand Tier A plugins, fault containment, and consent ledgers.
read_when:
  - Serving CoreBlow tools to external IDE/CLI hosts with coreblow mcp serve
  - Connecting external MCP servers or inspecting plugin tool namespacing
  - Understanding ExtensionTierPolicy, CapabilityConsentLedger, and fault containment
---

# MCP Sovereign Bridge and Plugin Architecture

CoreBlow integrates both external **Model Context Protocol (MCP)** tool servers and native **Tier A plugins** behind explicit permission grants and process isolation boundaries.

## CoreBlow as an MCP Server (`coreblow mcp serve`)

Run CoreBlow's built-in stdio MCP server (`src/mcp/coreblow-tools-serve.ts` and `src/mcp/plugin-tools-serve.ts`) so external IDEs, desktop copilots, or CI scripts can invoke CoreBlow's `75` native tools and active plugin tools:

```bash
# Serve all 75 native tools + plugin tools over stdio JSON-RPC
coreblow mcp serve

# Inspect external MCP servers configured on the Gateway
coreblow mcp list
```

### Namespacing & Sovereign MCP Bridge

- **Collision-free plugin tool IDs (`plugin-tools-handlers.ts`)**: Extension-registered tools exposed via `plugin-tools-serve` use deterministic `${pluginId}__${toolName}` namespacing so plugins never shadow core tools or each other.
- **Channel MCP notifications (`channel-bridge.ts`)**: MCP channel bridges stream asynchronous updates on `notifications/coreblow/channel` and `notifications/coreblow/channel/permission_request`.
- **Sovereign Microkernel MCP Bridge (`sovereign-mcp-bridge.ts`)**: Exposes cognitive primitives including `cory_memory_recall`, `cory_evoloop_distill`, `decision_router_resolve`, `war_room_orchestrate`, `pr_workflow_evaluate`, and `sovereign_release_audit`.

## Connecting External MCP Servers

Manage stdio or HTTP/SSE MCP servers declaratively from `coreblow.json`, the CLI, or the **MCP** (`mcp`) tab in the Web Control UI (`/api/corehub/mcp/servers`):

- Install entries from the verified catalog (`installFromCatalog`) or custom binary commands.
- Probe server schemas live (`probeMcpServer`) before admitting tools into agent sessions.
- Keep large MCP toolsets behind CoreBlow's 3-Bridge `tool_search` layer so idle schemas do not bloat prompt tokens.

## Two-Tier Extensibility (`ExtensionTierPolicy`)

CoreBlow distinguishes core microkernel services (`cory-memory`, `provider-runtime`, `tool-runtime`) from user-extensible layers:

| Layer | Packaging | Capabilities | Containment |
| --- | --- | --- | --- |
| **Tier A: Plugins** | `extensions/*` (`package.json` + `coreblow.plugin.json`) | Channels, providers, tools, Gateway HTTP routes, RPC methods, lifecycle hooks, chat views | `containPluginExecution` fault boundary + `CapabilityConsentLedger` explicit consent |
| **Tier B: Skills** | `SKILL.md` V2 folders (`~/.coreblow/skills/`) | Declarative workflows, slash commands, learned EvoLoop playbooks | `AST Skill Guard` + `RAW_SECRET_PATTERNS` + Zone 0 quarantine |

Loaded Tier A plugins interact exclusively through the public `CoreBlowPluginApi` surface (`coreblow/plugin-sdk/*`) rather than mutating Gateway internals or bypassing Trust Zone rules.

## Related Documentation

- [Tools, AST Skill Guard, and EvoLoop](/user-guide/tools-and-skills)
- [Plugins Documentation](/integrations/plugins)
- [CoreHub Storefront & Trust Model](/integrations/plugins/corehub-trust-and-artifacts)
- [MCP CLI Commands](/cli/mcp)
