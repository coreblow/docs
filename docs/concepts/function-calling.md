---
title: Function Calling & Cache-Preserving Tool Search
description: Strict JSON tool schemas and CoreBlow's Cache-Preserving 3-Bridge Tool Search (tool_search, tool_describe, tool_call) with RBAC authorization.
---

# Function Calling & Cache-Preserving Tool Search

CoreBlow exposes built-in tools, plugin extensions, and external MCP servers through JSON-schema function calling, pairing direct core tools with a **Cache-Preserving 3-Bridge Tool Search** (`src/agents/tool-search/`) when large tool catalogs would bloat prompt prefixes.

## Cache-Preserving 3-Bridge Tool Search (`src/agents/tool-search/`)

Loading dozens of deferred MCP or plugin tool schemas eagerly on every turn consumes thousands of tokens and breaks prompt KV caching whenever plugins load or unload. CoreBlow solves this with `DEFAULT_TOOL_SEARCH_CORE_TOOLS`:

1. Keep compact core tools (`read`, `write`, `memory_search`) plus the 3 stateless bridge tools active (`TOOL_SEARCH_BRIDGE_NAMES`):
   - `tool_search` (`query`, `limit` 1–25): Searches deferred tools by keyword and returns compact matching summaries across selectable listing tiers (`full`, `names`, `bare`).
   - `tool_describe` (`names[]`): Hydrates exact parameter JSON schemas on demand only for tools the agent intends to call.
   - `tool_call` (`name`, `arguments`): Dispatches the target tool cleanly after passing fail-closed policy checks.
2. `buildStatelessToolCatalog` computes live policy-filtered catalogs deterministically without mutating static system prefixes across turns.

## Fail-Closed RBAC Authorizer (`createToolSearchAuthorizer`)

Before `tool_call` executes any deferred tool, `createToolSearchAuthorizer` (`src/agents/tool-search/authorizer.ts`) enforces effective agent tool policies, group channel policies, subagent session restrictions, and `PersistentRbacStore` (`rbac.db`) bindings identically to eager tool invocation.

## Related Documentation

- [Tool API](/api/tool-api)
- [Permissions Reference](/reference/permissions-reference)
- [Token Counting](/concepts/token-counting)
