---
title: Stream Format Reference
description: Wire formats for HTTP SSE chat.completion.chunk streams, data DONE sentinels, and WebSocket chat/agent deltas in CoreBlow.
---

# Stream Format Reference

CoreBlow emits real-time token and tool execution streams over Server-Sent Events (HTTP) and typed event frames (WebSocket).

## HTTP SSE Wire Format (`text/event-stream`)

When `"stream": true` is sent to `POST /v1/chat/completions` or `POST /v1/responses`, `setSseHeaders` disables response caching/buffering and writes standard `data:` lines followed by `writeDone`:

```text
data: {"id":"chatcmpl-01","object":"chat.completion.chunk","created":1764633600,"model":"anthropic/claude-sonnet-4-6","choices":[{"index":0,"delta":{"content":"Hello"},"finish_reason":null}]}

data: [DONE]
```

## WebSocket `chat` Event Stream Format

Interactive clients consume `event: "chat"` frames keyed by `runId` and `sessionKey`:

```json
{
  "type": "event",
  "event": "chat",
  "payload": {
    "runId": "run_01J...",
    "sessionKey": "agent:default:web:main",
    "state": "delta",
    "message": {
      "role": "assistant",
      "content": [{ "type": "text", "text": "Streaming update..." }]
    }
  }
}
```

Valid `state` transitions are `delta` -> `final`, `delta` -> `aborted` (via `chat.abort`), or `error`.

## Related Documentation

- [Streaming API](/api/streaming-api)
- [Gateway Streaming](/user-guide/gateway/http-and-openai-api)
- [Event Format Reference](/reference/event-format)
