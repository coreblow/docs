---
title: Health Format Reference
description: JSON schemas returned by GET /health, GET /readyz, and the WebSocket health and status RPC methods in CoreBlow.
---

# Health Format Reference

CoreBlow exposes consistent health and readiness shapes across unauthenticated HTTP probe endpoints and authenticated WebSocket `health` / `status` RPC calls.

## HTTP Probe Payloads (`/healthz` and `/readyz`)

- `GET /health` or `GET /healthz`: Returns HTTP `200 OK` with `{ "ok": true, "status": "live" }`.
- `GET /ready` or `GET /readyz`: Returns HTTP `200 OK` when ready or `503 Service Unavailable` during boot/shutdown. `canRevealReadinessDetails` limits verbose subsystem breakdowns (`failing`, `channels`, `uptimeMs`) to loopback requests or authenticated `Authorization: Bearer <token>` callers; unauthenticated remote probes receive concise readiness status without leaking host topology.

## WebSocket `health` & `status` RPC Shapes

Authenticated clients receive subsystem telemetry inside both the `hello-ok` `snapshot` object and direct `health` RPC calls:

```json
{
  "ok": true,
  "ts": 1764633600000,
  "cached": true,
  "channels": {
    "telegram": { "configured": true, "connected": true }
  }
}
```

Pass `{ "probe": true }` to bypass the `HEALTH_REFRESH_INTERVAL_MS` cache and execute live subsystem probes. Call `status` with `operator.admin` scope (`includeSensitive: true`) to include full configuration paths and diagnostic details.

## Related Documentation

- [Gateway Monitoring](/guides/observability/monitoring-and-health)
- [HTTP Status Codes](/reference/status-codes)
- [Gateway Caching](/guides/observability/telemetry-metrics-tracing)
