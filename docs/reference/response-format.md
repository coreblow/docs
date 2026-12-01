---
title: Response Format Reference
description: WebSocket RPC response envelopes, JSON-RPC 2.0 A2A results, and OpenAI /v1/chat/completions response formats in CoreBlow.
---

# Response Format Reference

CoreBlow standardizes synchronous response payloads across WebSocket RPC calls, OpenAI-compatible HTTP endpoints, and federated A2A handlers.

## WebSocket JSON-RPC Response Frame

Every WebSocket request returns a matching `id` frame:

```json
{
  "type": "res",
  "id": "req_01J...",
  "ok": true,
  "payload": {
    "models": [],
    "defaultModel": "anthropic/claude-sonnet-4-6"
  }
}
```

Failed calls set `"ok": false` with `{ "error": { "code", "message", "details" } }`.

## OpenAI HTTP Response (`/v1/chat/completions`)

Returns standard `chat.completion` envelopes containing `id`, `object`, `created`, `model`, `choices` (`finish_reason`, `message`), and normalized `usage` counts (`prompt_tokens`, `completion_tokens`, `total_tokens`).

## A2A JSON-RPC 2.0 Response (`POST /a2a`)

```json
{
  "jsonrpc": "2.0",
  "id": "task-1",
  "result": {
    "id": "task-1",
    "status": { "state": "completed" }
  }
}
```

## Related Documentation

- [Event Format Reference](/reference/event-format)
- [Stream Format Reference](/reference/stream-format)
- [HTTP Status Codes](/reference/status-codes)
