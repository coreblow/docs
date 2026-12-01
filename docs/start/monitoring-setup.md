---
title: Monitoring Setup
description: Configure /healthz probes, coreblow doctor, OpenTelemetry (OTLP) export, and Control UI live telemetry
---

# Monitoring Setup

CoreBlow exposes built-in health endpoints, CLI probes, structured JSONL logging, and native **OpenTelemetry (`diagnostics.otel`)** export so you can monitor uptime, queue latency, and model usage across local and cloud hosts.

## 1. Gateway Health & Liveness Probes

The Gateway exposes `GET /healthz` (used by `docker-compose.yml` healthchecks) and `/api/status`:

```bash
curl -sf http://127.0.0.1:18789/healthz
coreblow health --json
coreblow channels status --probe
```

## 2. Enable OpenTelemetry Export (`diagnostics.otel`)

In `coreblow.json`, export traces, metrics, and logs to any OTLP collector (`http/protobuf` or `grpc`):

```json5
{
  diagnostics: {
    enabled: true,
    stuckSessionWarnMs: 120000,
    otel: {
      enabled: true,
      endpoint: "http://127.0.0.1:4318",
      protocol: "http/protobuf",
      serviceName: "coreblow-gateway",
      traces: true,
      metrics: true,
      logs: true,
      sampleRate: 0.25,
      flushIntervalMs: 10000,
    },
  },
}
```

## 3. Control UI & Companion Monitors

- **Web Control UI (`18789`):** Inspect Overview, Instances, Sessions, Usage, and Logs tabs directly in your browser.
- **CoreBar (`coreblow/corebar`):** Lightweight macOS menu bar monitor displaying live Gateway latency and connectivity.

## Related Pages

- [Health Checks](/diagnostics/health-checks) — `/healthz` and `coreblow doctor` probes
- [Metrics & Usage](/diagnostics/metrics) — Token cost estimation and OTLP metrics
- [Logging](/logging) — Log levels, rotation caps, and secret redaction
