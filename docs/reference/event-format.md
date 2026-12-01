---
title: Event Format Reference
description: Canonical JSON schema for CoreBlow Gateway WebSocket event frames (connect.challenge, chat, agent, tick, presence, exec.approval.requested).
---

# Event Format Reference

The CoreBlow Gateway broadcasts live state transitions over WebSocket using typed JSON event frames defined in `GATEWAY_EVENTS`.

## Wire Envelope Schema

Every asynchronous event frame uses this top-level shape:

```json
{
  "type": "event",
  "event": "chat",
  "seq": 42,
  "payload": {
    "runId": "run_01J...",
    "sessionKey": "agent:default:web:main",
    "state": "delta"
  }
}
```

## Core Event Types

| Event Name | Payload Purpose |
| :--- | :--- |
| `connect.challenge` | Initial handshake challenge carrying cryptographic `nonce` |
| `tick` | Periodic heartbeat fired every `policy.tickIntervalMs` |
| `chat` | Streaming turn deltas, final message payloads, `aborted`, or `error` state |
| `agent` | Structured agent step and tool execution lifecycle updates |
| `session.message` / `session.tool` / `sessions.changed` | Session transcript and active run inventory updates |
| `presence` / `health` / `heartbeat` | Connected client roster and subsystem readiness updates |
| `cron` / `talk.mode` / `voicewake.changed` | Scheduler triggers and voice wake mode transitions |
| `exec.approval.requested` / `exec.approval.resolved` | Operator confirmation requests and decisions for host tools |
| `plugin.approval.requested` / `plugin.approval.resolved` | Plugin capability consent and approval events |
| `node.pair.*` / `device.pair.*` / `node.invoke.request` | Companion device pairing and node action dispatches |

## Related Documentation

- [WebSocket API](/api/websocket-api)
- [Stream Format Reference](/reference/stream-format)
- [CoreBlow API Reference](/api-reference)
