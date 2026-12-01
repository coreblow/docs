---
title: Session Management
description: Deterministic session keys, per-channel-peer dmScope isolation, history caps, compaction, and unified session APIs in CoreBlow.
---

# Session Management

Sessions isolate conversation history, working directories, active model overrides, and tool state across channels, Web Control UI tabs, cron triggers, and CoreFlow workers.

## Deterministic Session Keys

Every active thread resolves to a structured session key shaped by agent ID and channel scope:

- **Main operator chat**: Shared default operator session or web session scope.
- **Direct messages (`session.dmScope`)**: Defaults to `"per-channel-peer"` so DMs from distinct channels or users never share memory or transcript context (`per-account-channel-peer` further separates multi-account bots).
- **Group chats & threads**: Channel group IDs and `:thread:<id>` / `:topic:<id>` suffixes keep parallel discussions cleanly partitioned.

## Transcript Bounds & Compaction

CoreBlow persists JSONL turn transcripts on disk under `~/.coreblow/sessions/` and indexes unified session metadata (`listUnifiedSessions`):

- `chat.history` enforces a `128 KB` single-message retrieval ceiling (`CHAT_HISTORY_MAX_SINGLE_MESSAGE_BYTES`) so oversized tool outputs never stall Control UI rendering.
- `sessions.compact` (and automatic context-window compaction) summarizes older conversation turns while preserving tool state and Cory long-term memories.

## Managing Sessions via RPC & HTTP

Inspect, steer, abort, or reset live sessions using `sessions.list`, `sessions.create`, `sessions.send`, `sessions.steer`, `sessions.abort`, `sessions.patch`, `sessions.reset`, and `sessions.delete`, or manage unified Control UI session records via `/api/corehub/sessions`.

## Related Documentation

- [Message Pipeline](/design/message-pipeline)
- [WebSocket API](/api/websocket-api)
- [Agent API](/api/agent-api)
