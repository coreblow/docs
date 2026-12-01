---
title: Streaming Architecture
description: Normalized dop-openai-stream parsing, SSE flushing (writeDone), WebSocket chat delta events, and abort propagation in CoreBlow.
---

# Streaming Architecture

CoreBlow normalizes streaming token deltas, reasoning blocks, and tool calls across heterogeneous upstream SDKs (`src/providers/dop-openai-stream.ts`), delivering smooth low-latency output to CLI, Web Control UI, and HTTP clients.

## Upstream-to-Client Streaming Flow

1. **Provider Adapter**: Reads SSE / HTTP chunks from Anthropic, OpenAI, Gemini, DeepSeek, Groq, or Ollama and emits typed text, `<think>`, tool-call, and usage frames.
2. **Channel & UI Filtering**: Web Control UI (`chat` tab) renders live markdown + collapsible reasoning sections via WebSocket `chat` (`state: "delta"` -> `"final"`), whereas external messaging channels buffer safely and suppress raw reasoning leaks.
3. **OpenAI HTTP Gateway**: `/v1/chat/completions` and `/v1/responses` flush SSE `chat.completion.chunk` frames directly and terminate cleanly with `data: [DONE]`.

## Instant Abort Propagation (`chat.abort`)

Pressing Escape in TUI, clicking Stop in Web Chat, or invoking `chat.abort` propagates an `AbortSignal` all the way down to the active provider HTTP stream and in-flight sandbox tool processes cleanly.

## Related Documentation

- [Streaming API](/api/streaming-api)
- [Stream Format Reference](/reference/stream-format)
- [Gateway Streaming](/gateway/streaming-gw)
