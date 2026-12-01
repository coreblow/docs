---
title: Gateway Monitoring
description: Live health probes, WebSocket tick heartbeats, token usage tracking, and operator dashboards for the CoreBlow Gateway.
---

# Gateway Monitoring

Monitor the CoreBlow Gateway in real time across HTTP probes, WebSocket events, CLI diagnostics, and the Web Control UI `Overview` and `Usage` tabs.

## Liveness, Readiness, and Deep Probes

- `GET /health` or `GET /healthz`: Fast process liveness indicator (`200 OK`).
- `GET /ready` or `GET /readyz`: Readiness status (`200 OK` when accepting traffic, `503` otherwise). Authenticated `Authorization: Bearer <token>` or loopback callers receive per-subsystem details (`canRevealReadinessDetails`).
- `coreblow health` / `coreblow status --deep`: Runs live probe checks across Gateway RPC, paired nodes, channels, and configured model providers.

## WebSocket Heartbeat & State Events

Once connected, WebSocket clients receive continuous control-plane telemetry via Gateway events:

- `tick`: Periodic heartbeat emitted every `policy.tickIntervalMs` so UIs detect stalled connections immediately.
- `health`: Updated subsystem readiness snapshots.
- `presence` / `system-presence`: Active connected Control UI browsers, CLI sessions, and paired device nodes.
- `sessions.changed` / `cron` / `exec.approval.requested`: Live notifications whenever agent runs, schedules, or tool approvals change state.

## Usage and Cost Telemetry

The Gateway exposes `usage.status` and `usage.cost` RPC methods to track request counts, input/output/cache token totals, and estimated spend per model and channel, powering both `coreblow usage` and the Web Control UI `Usage` tab.

## Related Documentation

- [Health Format](/reference/health-format)
- [Metrics Format](/reference/metrics-format)
- [Web Dashboard](/web/dashboard)
