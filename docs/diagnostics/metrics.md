---
title: Metrics & Usage
description: Track token counts, estimated spend, cron telemetry, and OTLP metric exports in CoreBlow
---

# Metrics & Usage

Understand how CoreBlow meters token consumption, estimated spend, background cron usage, and OpenTelemetry (`diagnostics.otel`) metrics.

## Local Usage & Cost Metrics

- **Interactive TUI & Headless Runner:** `estimateCostUsd` (`src/tui/ink/context-telemetry.ts`) tracks prompt, completion, and cache token usage per turn.
- **Cron Telemetry (`CronUsageSummary` in `src/cron/types.ts`):** Every isolated cron execution records `input_tokens`, `output_tokens`, `total_tokens`, `cache_read_tokens`, `cache_write_tokens`, `model`, and `provider`.
- **Web Control UI Usage Tab:** Visualizes session and provider breakdowns locally on the Gateway.

## Exporting Metrics via OpenTelemetry (`diagnostics.otel`)

Set `diagnostics.otel.metrics: true` with `flushIntervalMs` and `endpoint` in `coreblow.json` to push runtime counters and histograms to any OTLP collector (Prometheus OTEL receiver, Grafana Mimir, Datadog Agent, or Honeycomb).

## Related Pages

- [Telemetry & Observability](/telemetry) — Local-first telemetry controls
- [Monitoring Setup](/start/monitoring-setup) — Configuring OTLP endpoints
- [Usage Costs & Quotas](/cli/status) — Inspecting local status and spend summaries
