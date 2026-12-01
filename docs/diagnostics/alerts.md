---
title: Diagnostics Alerts
description: Monitor stuck sessions, Cron failure alerts, channel disconnects, and OTLP threshold alerting
---

# Diagnostics Alerts

CoreBlow surfaces operational failure signals locally via Gateway logs, channel notifications, and **Cron failure alerts**, and can forward metrics and logs to external alerting pipelines over OpenTelemetry (`diagnostics.otel`).

## Built-In Alerting Mechanisms

| Signal Source | Mechanism | Configuration / Command |
| --- | --- | --- |
| **Stuck Session Detection** | Logs a warning when an active session turn exceeds `stuckSessionWarnMs` (`120000` ms default) | `diagnostics.stuckSessionWarnMs` |
| **Cron Job Failures** | `CronFailureAlert` notifies a fallback channel (`announce`) or HTTP endpoint (`webhook`) after `after` consecutive errors with `cooldownMs` | `--best-effort-deliver`, `failureDestination` in cron config |
| **Channel Disconnections** | Surfaces `offline` / `error` status and loop-protection state | `coreblow channels status --probe --json` |
| **Security Posture Regressions** | Highlights unsafe permissions, plain secrets, or open DM policies | `coreblow security audit --json` |

## Wiring External Alerting (Alertmanager / Grafana)

Enable `diagnostics.otel` in `coreblow.json` (`traces`, `metrics`, `logs`) and create alert rules in Grafana / Prometheus on `stuckSessionWarn` logs, Gateway `/healthz` HTTP non-200 responses, or repeated provider HTTP 429/5xx counts.

## Related Pages

- [Scheduled Tasks (Cron)](/automation/scheduled-tasks) — Failure alert delivery targets
- [Monitoring Setup](/start/monitoring-setup) — Configuring OTLP collectors
- [Health Checks](/diagnostics/health-checks) — `/healthz` and `coreblow health`
