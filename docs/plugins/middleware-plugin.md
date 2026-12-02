---
title: Plugin Tool-Result Middleware
description: Transform or redact agent tool outputs safely using CoreBlow agent-tool-result-middleware hooks.
---

# Plugin Tool-Result Middleware

Extensions can inspect, normalize, or sanitize tool outputs before they enter LLM context windows using CoreBlow's tool-result middleware pipeline (`src/plugins/agent-tool-result-middleware.ts`).

## How Tool-Result Middleware Works

When an agent invokes native tools, plugin tools, or MCP bridges:

1. CoreBlow's `SecretRedactor` scrubs API keys, Bearer headers, and private keys deterministically first.
2. Registered plugin middleware receives typed result blocks with size metadata (`truncation` guards prevent oversized outputs from overflowing context).
3. Modified payloads flow cleanly back to `CognitiveCoordinator` while preserving structured `details` metadata for Web Control UI rendering.

## Fault & Latency Guardrails

Tool middleware runs inside timeout-monitored boundaries tracked by `PluginPerfMonitor` (`src/plugins/perf-monitor.ts`) and cannot leak unredacted secrets across Trust Zones (`ASI02`).

## Related Documentation

- [Gateway Middleware Concept](/user-guide/gateway/http-and-openai-api)
- [Plugin Hooks](/plugins/hooks-plugin)
- [Tools Overview](/tools/overview-tools)
