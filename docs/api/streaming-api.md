---
title: Streaming API
description: Server-Sent Events (SSE) on /v1/chat/completions and /v1/responses alongside real-time WebSocket chat/agent streams in CoreBlow.
---

# Streaming API

CoreBlow streams partial assistant tokens, reasoning tags, tool calls, and approval prompts over both HTTP Server-Sent Events (SSE) and native WebSocket JSON-RPC frames.

## HTTP SSE Streaming (`/v1/chat/completions` and `/v1/responses`)

Set `"stream": true` on OpenAI-compatible `POST /v1/chat/completions` or `POST /v1/responses` calls. `setSseHeaders` configures `Content-Type: text/event-stream`, `Cache-Control: no-cache`, and disables proxy buffering, then emits incremental chunks terminated cleanly by `writeDone` (`data: [DONE]`):

```bash
curl -N -X POST http://127.0.0.1:18789/v1/chat/completions \
  -H "Authorization: Bearer $COREBLOW_GATEWAY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "anthropic/claude-sonnet-4-6",
    "stream": true,
    "messages": [{"role": "user", "content": "Explain Gateway scopes."}]
  }'
```

## WebSocket Event Streaming (`chat`, `agent`, `exec.approval.requested`)

Interactive TUI and Web Control UI clients maintain persistent WebSocket connections after completing the `connect.challenge` -> `hello-ok` handshake:

1. Client sends `req` frame for `chat.send` (or `agent`) with `{ sessionKey, message, attachments }`.
2. Gateway emits `event` frames as the run progresses:
   - `chat` (`state: "delta" | "final" | "aborted" | "error"`) carrying incremental text and reasoning blocks.
   - `agent` carrying structured lifecycle phases and tool call transitions.
   - `exec.approval.requested` / `plugin.approval.requested` whenever operator confirmation is required before running a gated tool or command.
3. Client can interrupt any active turn cleanly with `chat.abort`.

## Related Documentation

- [Stream Format Reference](/reference/stream-format)
- [Gateway Streaming](/user-guide/gateway/http-and-openai-api)
- [WebSocket API](/api/websocket-api)
