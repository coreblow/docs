---
title: Telemetry, Cost Metrics, and OpenTelemetry Tracing
description: Track token spend (estimateCostUsd, CronUsageSummary), inspect Web UI Usage metrics, export OTLP metrics/traces via diagnostics.otel, and debug KV prompt cache misses with cacheTrace.
read_when:
  - Tracking token consumption, cache savings, and estimated USD cost per model
  - Exporting traces, metrics, and logs via OpenTelemetry (diagnostics.otel)
  - Diagnosing unexpected prompt-cache invalidation with diagnostics.cacheTrace
---

# Telemetry, Cost Metrics, and OpenTelemetry Tracing

CoreBlow keeps usage analytics local-first by default while offering standard OpenTelemetry (`diagnostics.otel`) export for external observability platforms.

## Local Token & Cost Telemetry

- **TUI & Agent Runner (`estimateCostUsd`)**: Tracks input tokens, output tokens, and prompt-cache reads per turn in real time (`src/tui/ink/context-telemetry.ts`).
- **Cron Execution Records (`CronUsageSummary`)**: Records `input_tokens`, `output_tokens`, `total_tokens`, `cache_read_tokens`, `cache_write_tokens`, `model`, and `provider` on every isolated cron job run.
- **Web Control UI `Usage` Tab (`usage.status` & `usage.cost`)**: Visualizes daily spend (`totalCostUsd`), cache efficiency, and per-model breakdowns interactively.

## Exporting via OpenTelemetry (`diagnostics.otel`)

Forward Gateway spans, runtime metrics, and structured logs over `"http/protobuf"` or `"grpc"` OTLP exporters:

```json5
{
  diagnostics: {
    enabled: true,
    otel: {
      enabled: true,
      endpoint: "http://127.0.0.1:4318",
      protocol: "http/protobuf",
      serviceName: "coreblow-gateway",
      traces: true,
      metrics: true,
      sampleRate: 0.25
    }
  }
}
```

Include optional `diagnostics.otel.headers` for authenticated collector endpoints (Prometheus OTLP, Grafana Mimir/Tempo, Datadog Agent, Honeycomb).

## Prompt Cache Diagnostics (`diagnostics.cacheTrace`)

When investigating why upstream KV prompt caches miss between turns, enable local cache tracing temporarily:

```json5
{
  diagnostics: {
    cacheTrace: {
      enabled: true,
      filePath: "~/.coreblow/logs/cache-trace.jsonl",
      includeMessages: false,
      includePrompt: false,
      includeSystem: true
    }
  }
}
```

Disable `cacheTrace` again after troubleshooting to minimize disk writes and keep logs compact.

## Related Documentation

- [Monitoring & Health Probes](/guides/observability/monitoring-and-health)
- [Profiling & Resource Debugging](/guides/observability/profiling-and-resources)
- [Web Control UI Usage Tab](/user-guide/web-control-ui)
