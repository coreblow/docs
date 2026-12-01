---
title: Data Flow Architecture
description: End-to-end movement of prompts, streaming tokens, tool calls, Cory memories, and CoreFlow state across CoreBlow.
---

# Data Flow Architecture

Understand how data moves between user surfaces, the CoreBlow Gateway, upstream or local LLM providers, tool sandboxes, and persistent storage.

## Request & Turn Data Flow

1. **Surface Ingestion**: A user submits input via CLI/TUI, Web Control UI (`chat.send`), messaging channel adapter, `/v1/chat/completions`, `/hooks/*`, or A2A `/a2a`.
2. **Gateway Security & Routing**: `handleRequest` or WebSocket frame validation checks authentication, origin, rate limits, Emergency Stop status, and `operator.*` scope, then resolves the target `sessionKey` via `dmScope` rules.
3. **Context Assembly**: The agent runtime loads system instructions, bounded session history, relevant Cory SQLite FTS5 + vector memories, and effective tool schemas (`tools.effective`).
4. **Model Streaming & Tool Execution**: Requests stream from configured primary/fallback models (cloud providers or local Ollama/vLLM). Tool calls invoke sandboxed handlers, workspace boundary checks (`openBoundaryFile`), or paired device nodes — pausing on `exec.approval.requested` when operator confirmation is required.
5. **Persistence & Fan-Out**: Final turns append atomically to JSONL session transcripts, enqueue async Cory knowledge updates if configured, and broadcast `chat` / `agent` / `sessions.changed` events to subscribed UI clients and destination channels.

## Control UI & Local State Hygiene

Browser clients strip `?token=` / `#token=` parameters immediately on boot via `history.replaceState`, persist preferences locally (`coreblow.control.settings.v1`), and sign WebSocket nonces with client-held Ed25519 keys.

## Related Documentation

- [Message Pipeline](/design/message-pipeline)
- [Gateway Architecture Concept](/concepts/gateway)
- [Memory API](/api/memory-api)
