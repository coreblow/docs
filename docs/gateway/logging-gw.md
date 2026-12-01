---
title: Gateway Logging
description: Structured JSONL gateway logs, live WebSocket log tailing, redaction safeguards, and rotation policies in CoreBlow.
---

# Gateway Logging

CoreBlow writes structured diagnostic logs from the Gateway control plane, channel adapters, CoreFlow workers, and plugin hooks to both local disk files and live streaming RPC subscribers.

## Log Streams and Destinations

- **File logs**: Written in newline-delimited JSON under `~/.coreblow/logs/` (including `gateway.log` and rotated archives).
- **CLI inspection**: Tail and filter structured entries without manual file parsing:

```bash
# Follow live Gateway logs
coreblow logs --follow

# Filter recent warning and error entries
coreblow logs --level warn --limit 200
```

- **Web Control UI (`Logs` tab)**: Subscribes via the WebSocket `logs.tail` RPC method (`operator.read` scope) with cursor-based pagination, level filtering, and text search.

## Log Levels and Subsystem Tags

Log levels follow standard ascending severity: `debug`, `info`, `warn`, `error`, and `fatal`. Each JSON line carries timestamp, level, subsystem tag (such as `gateway/http`, `gateway/ws`, `channels/telegram`, or `a2a`), correlation run ID, and message metadata.

## Secret Redaction

Before log records reach disk or WebSocket `logs.tail` streams, CoreBlow passes strings through redaction utilities to mask bearer tokens, API keys, webhook secrets, and paired device credentials. Diagnostic payloads on `/readyz` and `status` likewise omit sensitive configuration details unless requested by an authenticated `operator.admin` session.

## Related Documentation

- [Log Format](/reference/log-format)
- [Gateway Debugging](/debug/gateway-debug)
- [Gateway Monitoring](/gateway/monitoring)
