---
title: Log Format Reference
description: JSONL log entry fields, severity levels, logs.tail RPC cursors, and credential redaction in CoreBlow Gateway logs.
---

# Log Format Reference

The CoreBlow Gateway emits structured JSON-lines (`JSONL`) records to `~/.coreblow/logs/gateway.log` and streams them over the WebSocket `logs.tail` RPC method.

## Record Schema

Each line represents one self-contained JSON object:

```json
{
  "ts": "2026-12-01T12:34:56.789Z",
  "level": "info",
  "subsystem": "gateway/http",
  "runId": "run_01J...",
  "message": "request completed",
  "meta": {
    "method": "POST",
    "path": "/v1/chat/completions",
    "status": 200,
    "durationMs": 412
  }
}
```

## Field Definitions

- `ts`: ISO-8601 UTC timestamp string.
- `level`: Severity (`debug`, `info`, `warn`, `error`, `fatal`).
- `subsystem`: Emitting module namespace (e.g., `gateway/ws`, `gateway/http`, `channels/slack`, `a2a`).
- `runId` / `sessionKey` (optional): Correlation identifiers for tracing multi-turn agent workflows.
- `message`: Concise human-readable summary string.
- `meta`: Structured contextual metadata with tokens, Authorization headers, and API keys masked automatically by redaction utilities.

## Cursor Tailing (`logs.tail`)

Call `logs.tail` (`operator.read` scope) with `{ cursor, limit, maxBytes }` to page backward or follow live appends smoothly in both CLI (`coreblow logs --follow`) and the Web Control UI `Logs` tab.

## Related Documentation

- [Gateway Logging](/guides/observability/logging-and-errors)
- [Gateway Debugging](/getting-started/troubleshooting)
- [Metrics Format Reference](/reference/metrics-format)
