---
title: Types Reference
description: Core TypeScript interfaces for plugins, CoreHub manifests, hooks, MCP tools, and interactive ChatNativePluginView contracts in CoreBlow.
---

# Types Reference

Summary of foundational TypeScript interfaces exported across `@coreblow/plugin-sdk` and CoreBlow extension contracts.

## Core Plugin & App Store Contracts

- **`CoreBlowPluginApi`**: Provides `id`, `config`, `logger`, `registerTool`, `registerCommand`, `registerChannel`, `registerGatewayMethod`, `registerHttpRoute`, and `on`.
- **`CoreHubAppManifest` (`src/plugins/app-store-contract.ts`)**: `id`, `version`, `minGatewayVersion`, `capabilities: CoreHubCapability[]`, `publisher: CoreHubPublisherInfo`, `hotReloadSafe: boolean`, and `integrity: string`.
- **`CoreHubCapability`**: `"network" | "filesystem" | "shell" | "credentials" | "webhook"`.
- **`PluginPerfSnapshot` & `SystemPerfReport` (`src/plugins/perf-monitor.ts`)**: Typed discovery, hook p95/p99 latency, and memory telemetry reports.

## Hook & Interactive UI Contracts

- **`PluginHookName` (`src/plugins/types.ts`)**: Typed union covering `before_prompt_build`, `llm_input`, `llm_output`, `agent_end`, `subagent_ended`, compaction, and message lifecycle events.
- **`ChatNativePluginView` & `RenderedChatNativeView`**: Typed card/action schema rendering safely into `markdownCard` (`markdown_card`), `cockpitHtmlSnippet` (`cockpit_html`), and `structuredBlocks` (`channel_blocks`).

## Related Documentation

- [SDK Reference](/reference/sdk-reference)
- [Hooks Reference](/reference/hooks-reference)
- [Tool Format Reference](/reference/tool-format)
