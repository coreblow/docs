---
title: Monitoring, Health Probes, and Alerting
description: Gateway /health and /healthz HTTP probes, coreblow health/doctor CLI diagnostics, stuckSessionWarnMs alerts, Cron failure alerts, and Control UI dashboards.
read_when:
  - Wiring Docker, Kubernetes, or load balancer liveness and readiness probes
  - Monitoring Gateway connectivity, stuck sessions, and cron failures
  - Setting up Alertmanager or Grafana alerts from OTLP telemetry
---

# Monitoring, Health Probes, and Alerting

Monitor every running CoreBlow Gateway continuously across HTTP health endpoints, CLI probes, Web Control UI views, and configurable failure alerts.

## HTTP Liveness & Readiness Probes

The Gateway exposes lightweight health endpoints on its control port (`19496` default, or `3000` in container templates):

```bash
# Public liveness probe (200 OK when HTTP/control plane responds)
curl -sf http://127.0.0.1:19496/healthz

# Authenticated readiness check off-loopback
curl -sf -H "Authorization: Bearer $COREBLOW_GATEWAY_TOKEN" \
  http://127.0.0.1:19496/readyz
```

Container setups (`docker-compose.yml`, Kubernetes StatefulSet) poll `GET /healthz` every `30s` cleanly without requiring authentication tokens.

## CLI & Desktop Diagnostics

```bash
# Quick Gateway + channel JSON health check
coreblow health --json

# Live bot token probes across configured messaging adapters
coreblow channels status --probe --json

# Config schema, asset freshness, and network connectivity checks
coreblow doctor
coreblow doctor --net
```

On macOS/desktop workstations, **CoreBlow Studio Desktop** (`apps/desktop/`) and **CoreBar** display real-time `Online`/`Offline` Gateway presence directly inside the system menu bar and tray.

## Built-In Operational Alerts

| Signal | Mechanism | Configuration / Command |
| --- | --- | --- |
| **Stuck Session Warning** | Logs structured warning when a turn exceeds `stuckSessionWarnMs` (`120000` ms default) | `diagnostics.stuckSessionWarnMs` |
| **Cron Job Failures** | `CronFailureAlert` notifies fallback channel (`announce`) or HTTP `webhook` after `after` failures with `cooldownMs` | `failureDestination` / `--best-effort-deliver` |
| **Channel Disconnects** | Surfaces `offline` / `error` status and loop protection | `coreblow channels status --probe --json` |
| **Security Posture Drift** | Flags world-readable keys, exposed binds, or insecure DM settings | `coreblow security audit --json` |

For external alerting, enable `diagnostics.otel` (`traces`, `metrics`, `logs`) and build Prometheus/Grafana alerts on non-`200` `/healthz` responses, `stuckSessionWarn` events, or repeated `429`/`5xx` upstream spikes.

## Related Documentation

- [Logging, Redaction & Support Bundles](/guides/observability/logging-and-errors)
- [Telemetry, Metrics & Distributed Tracing](/guides/observability/telemetry-metrics-tracing)
- [Production Deployment Checklist](/guides/deploy/production-checklist)
