---
title: "Telemetry & Observability"
description: "Local-first telemetry posture, opt-in OpenTelemetry OTLP exports, and privacy controls in CoreBlow"
read_when:
  - Understanding local telemetry vs opt-in OpenTelemetry OTLP exports
---

# Telemetry & Observability

CoreBlow operates on a **local-first, zero-phone-home baseline**: runtime logs, token usage counters, and session metrics stay on your Gateway host unless you explicitly configure an external **OpenTelemetry (`diagnostics.otel`)** endpoint.

## What CoreBlow Tracks Locally

- **Token & Cost Telemetry (`src/tui/ink/context-telemetry.ts`, Web Control UI Usage tab):** Computes local per-session token counts and estimated USD spend from provider responses.
- **Runtime Diagnostics (`diagnostics.enabled`):** Records subsystem timing, stuck-session thresholds (`stuckSessionWarnMs`), and optional `cacheTrace` events locally.

## Opt-In OpenTelemetry (`diagnostics.otel`)

When operating production fleets, point `diagnostics.otel` at your own Prometheus / Grafana / Jaeger / Tempo / Honeycomb collector:

- `diagnostics.otel.enabled`: `false` unless explicitly enabled
- `diagnostics.otel.endpoint`: User-supplied OTLP HTTP/gRPC collector URL
- `diagnostics.otel.protocol`: `"http/protobuf"` or `"grpc"`
- `diagnostics.otel.traces`, `metrics`, `logs`: Fine-grained toggles per signal type
- `diagnostics.otel.sampleRate`: Trace sample rate (`0.0`–`1.0`)

To disable all extra instrumentation in constrained environments, set `diagnostics.enabled: false`.

## Related Pages

- [Data Privacy](/guides/security/data-privacy) — Local storage boundaries & credential isolation
- [Metrics & Usage](/guides/observability/telemetry-metrics-tracing) — Viewing session cost and usage metrics
