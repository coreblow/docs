---
title: Distributed Tracing & Cache Tracing
description: Inspect agent turn execution spans via diagnostics.otel and prompt-cache behavior via diagnostics.cacheTrace
---

# Distributed Tracing & Cache Tracing

Trace end-to-end execution across Gateway routing, channel dispatch, tool invocations, and LLM provider calls using OpenTelemetry (`diagnostics.otel`) and CoreBlow's local prompt-cache tracer (`diagnostics.cacheTrace`).

## 1. OpenTelemetry Distributed Tracing (`diagnostics.otel`)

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
      sampleRate: 0.25,
    },
  },
}
```

Supports both `"http/protobuf"` and `"grpc"` OTLP protocols with custom headers (`diagnostics.otel.headers`) for authenticated tracing backends.

## 2. Prompt Cache Trace (`diagnostics.cacheTrace`)

For diagnosing why prompt caching misses or why system prompts mutate between turns, temporarily enable `diagnostics.cacheTrace`:

```json5
{
  diagnostics: {
    cacheTrace: {
      enabled: true,
      filePath: "~/.coreblow/logs/cache-trace.jsonl",
      includeMessages: false,
      includePrompt: false,
      includeSystem: true,
    },
  },
}
```

Disable `cacheTrace` once investigation completes to minimize disk I/O and avoid storing verbose prompt snapshots.

## Related Pages

- [Monitoring Setup](/start/monitoring-setup) — Configuring OTLP exporters
- [Performance Tuning](/start/performance-tuning) — Optimizing prompt caching and latency
