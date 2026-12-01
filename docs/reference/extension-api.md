---
title: Extension API Reference
description: CoreBlow extension contract covering @coreblow/plugin-sdk subpath imports, register hooks, HTTP routes, WebSocket methods, and barrels.
---

# Extension API Reference

Contract reference for building workspace and external extensions (`extensions/*`) cleanly above `@coreblow/plugin-sdk`.

## Import Surface Contract

Extension production files must import exclusively from:

- Versioned public SDK subpaths: `coreblow/plugin-sdk/<subpath>` (`439` exported subpaths in `@coreblow/plugin-sdk`).
- Local extension barrels: `./api.ts` and `./runtime-api.ts`.

Never import core `src/**`, `src/plugin-sdk-internal/**`, sibling `extensions/*/src/**`, or the extension's own `coreblow/plugin-sdk/<id>` subpath from production modules.

## Registration Methods (`CoreBlowPluginApi`)

| Method | Purpose |
| :--- | :--- |
| `registerChannel` | Bind a messaging platform adapter with optional config UI & onboarding hooks |
| `registerTool` | Expose an agent tool cleanly across native turns and `plugin-tools-serve` (`${pluginId}__${name}`) |
| `registerCommand` | Add an interactive chat command surfaced in `commands.list` |
| `registerGatewayMethod` | Mount a typed WebSocket JSON-RPC handler gated by `METHOD_SCOPE_GROUPS` |
| `registerHttpRoute` | Attach a Gateway HTTP handler (`auth: "gateway" \| "plugin"`) |
| `on(hook, handler)` | Subscribe to typed lifecycle events (`before_prompt_build`, `llm_input`, `llm_output`, `agent_end`) |

## Related Documentation

- [SDK Reference](/reference/sdk-reference)
- [Extension Format Reference](/reference/extension-format)
- [Extension API Guide](/api/extension-api)
