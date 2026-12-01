---
title: Message Pipeline
description: Normalization, debouncing, scope isolation, turn execution, streaming deltas, and channel delivery in the CoreBlow message pipeline.
---

# Message Pipeline

The CoreBlow message pipeline transforms heterogeneous inputs — chat attachments, messaging platform webhooks, slash commands, and A2A tasks — into normalized, policy-checked agent turns and outbound replies.

## 1. Ingress & Media Normalization

Channel adapters and Web UI uploads normalize incoming payloads into unified message envelopes:

- Extract sender metadata, channel identifiers, account IDs, and thread/topic IDs.
- Validate uploaded or pasted attachments (e.g., Web UI image uploads restricted to `image/png`, `image/jpeg`, `image/webp`, `image/gif` up to `5 MB`; OpenAI HTTP limited to `8` images and `20 MB`).
- Strip and route slash commands (`/status`, `/compact`, `/goal`, custom skill triggers) cleanly via `commands.list`.

## 2. Lane Scheduling & Serialized Turn Execution

Messages map to deterministic session keys (`dmScope: "per-channel-peer"` by default) and enter per-session queues:

- Fast status commands can inspect session state immediately without waiting behind active streaming turns.
- Conversational messages enter the session lane, optionally coalescing rapid consecutive bursts before invoking the model turn.
- If a newer urgent operator instruction arrives mid-run, `sessions.steer` or `chat.abort` updates or cancels execution cleanly.

## 3. Egress Formatting & Delivery

Streaming outputs emit incremental WebSocket `chat` (`state: "delta" | "final"`) or HTTP SSE `data: [DONE]` frames. External messaging adapters suppress raw `<think>` reasoning blocks and unverified partial tool state, delivering only clean final replies (`reply` payloads and safe media links) to external chat surfaces.

## Related Documentation

- [Data Flow Architecture](/design/data-flow)
- [Session Management](/concepts/sessions)
- [Channel API](/api/channel-api)
