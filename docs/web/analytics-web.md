---
title: Web Analytics & Usage
description: Inspect token throughput, cache hit rates, daily cost breakdowns, and per-model utilization inside the Control UI Usage tab.
---

# Web Analytics & Usage

The **Usage** tab (`usage`) visualizes real-time token consumption, prompt-cache savings, and cost attribution across every CoreBlow agent, channel, and upstream or local model.

## Telemetry Sources (`usage.status` & `usage.cost`)

The Usage view queries the Gateway over WebSocket (`operator.read` scope) using `usage.status` and `usage.cost`, automatically refreshing summaries as new turns complete:

- **Input vs. Output Tokens**: Compare prompt context sizes against generated completion lengths over selectable date windows.
- **Prompt Cache Efficiency**: Track `cacheReadTokens` and cache write overhead across providers that support prefix caching.
- **Per-Model & Provider Breakdown**: Identify which primary or fallback models handle the majority of requests alongside estimated USD spend (`totalCostUsd`).

## Auditing Sessions & Logs Together

Combine the **Usage** tab with **Sessions** (`sessions`) and **Logs** (`logs`) to spot runaway loops, oversized tool outputs, or verbose system prompts — then trim context cleanly using `sessions.compact` (`chat` / `sessions` tab) or CLI `coreblow usage`.

## Related Documentation

- [Metrics Format Reference](/reference/metrics-format)
- [Web Control UI](/web/web-ui)
- [Gateway Monitoring](/gateway/monitoring)
