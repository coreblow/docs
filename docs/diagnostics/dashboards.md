---
title: Diagnostics Dashboards
description: Inspect live Gateway health, channel connections, sessions, token usage, and cron schedules in Control UI and OTLP dashboards
---

# Diagnostics Dashboards

Inspect CoreBlow runtime telemetry interactively through the built-in **Web Control UI** (`127.0.0.1:18789`), the **Terminal TUI / `corebar`**, or external Grafana / Prometheus dashboards fed by `diagnostics.otel`.

## Built-In Web Control UI Views

Open the local dashboard (`coreblow dashboard` or `http://127.0.0.1:18789`):

- **Overview:** Gateway version, uptime, bind address, connected clients, and health state.
- **Instances & Nodes:** Online desktop/mobile companions (`apps/desktop/`, `apps/android/`) and paired Node Hosts.
- **Sessions:** Active conversation keys, context fill percentage, and compaction state.
- **Usage:** Per-model token consumption and estimated USD spend.
- **Logs:** Filterable real-time Gateway & subsystem log stream.
- **Cron Jobs & Agents:** Job schedule status, last run status (`ok` / `error`), and agent inventory.

## External OTLP Dashboards

Export traces, metrics, and logs cleanly to Grafana Tempo/Loki/Prometheus by configuring `diagnostics.otel.endpoint` (`http/protobuf` or `grpc`) in `coreblow.json`.

## Related Pages

- [Monitoring Setup](/start/monitoring-setup) — Configuring OTLP export and probes
- [CLI: dashboard](/cli/dashboard) — Opening the Control UI safely
- [Metrics & Usage](/diagnostics/metrics) — Tracked metrics and usage counters
