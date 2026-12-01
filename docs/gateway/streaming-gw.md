---
title: Gateway Streaming (SSE & WebSocket)
description: Server-Sent Events (SSE) and WebSocket real-time delta streaming in CoreBlow Gateway.
---

# Gateway Streaming

CoreBlow Gateway delivers real-time assistant output, reasoning `<think>` deltas, and tool execution telemetry over both **HTTP Server-Sent Events (SSE)** and **WebSocket event frames**.

## HTTP SSE Streaming (`/v1/chat/completions`)

Set `"stream": true` on `POST /v1/chat/completions` (or `POST /v1/responses`). The Gateway sets `Content-Type: text/event-stream; charset=utf-8`, `Cache-Control: no-cache`, and `Connection: keep-alive`, emits `data: {"object":"chat.completion.chunk",...}` events, and terminates cleanly with `data: [DONE]`. Client disconnects are watched so in-flight turns abort cleanly when the HTTP socket closes.

```bash
curl -N -X POST http://127.0.0.1:18789/v1/chat/completions \
  -H "Authorization: Bearer $COREBLOW_GATEWAY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"model":"ollama/llama3.3","stream":true,"messages":[{"role":"user","content":"Stream 3 tips"}]}'
```

## WebSocket Event Streaming (`chat` & `agent`)

Over `ws://127.0.0.1:18789`, clients invoke `chat.send` and subscribe to live event frames:

| Event | Payload | Purpose |
| --- | --- | --- |
| `chat` | `{ runId, sessionKey, state, delta, message }` | Incremental assistant text deltas and final turn completion |
| `agent` | `{ runId, phase, toolName, args, result }` | Real-time tool start, update, and completion stream |
| `exec.approval.requested` | `{ id, toolCallId, name, args, riskLevel, expiresAtMs }` | Interactive tool/exec approval prompt |

To cancel an active stream mid-turn, send `chat.abort` with `{ sessionKey, runId }`.

## Related

- [Stream Format Reference](/reference/stream-format)
- [Streaming API](/api/streaming-api)
- [WebSocket API](/api/websocket-api)
