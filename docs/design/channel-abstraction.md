---
title: Channel Abstraction Design
description: Internal design of CoreBlow's ChannelPlugin SDK facade, MsgContext normalization, inbound debouncing, draft-stream previews, and typing/ack lifecycles.
---

# Channel Abstraction Design

CoreBlow isolates vendor messaging SDKs inside independent workspace extensions (`extensions/*`) built strictly above `coreblow/plugin-sdk/channel-*`, normalizing every platform onto shared core pipelines (`src/channels/`).

## Normalized Adapter Responsibilities (`ChannelPlugin`)

| Subsystem | Source Module | Behavior |
| :--- | :--- | :--- |
| Config & account snapshot | `account-inspection.ts`, `channel-config.ts` | Read-only credential inspection, default accounts, enabled state |
| Identity & conversation labels | `sender-identity.ts`, `conversation-label.ts` | Validates sender IDs against `MsgContext` and labels threads |
| Gating & debouncing | `command-gating.ts`, `mention-gating.ts`, `inbound-debounce-policy.ts` | Coalesces rapid bursts and blocks unauthenticated commands |
| Streaming & UX lifecycle | `typing-lifecycle.ts`, `draft-stream-loop.ts`, `ack-reactions.ts` | Shows typing indicators, interim draft edits, and final status reactions |
| Conversation bindings | `src/bindings/records.ts` | Persists runtime channel-to-session bindings (`createConversationBindingRecord`) |

## Clean Egress Delivery Rules

Channel adapters strip private `<think>` reasoning traces automatically and deliver strictly finalized payloads (`hasOutboundReplyContent`) rather than partial tool chatter to external chat surfaces.

## Related Documentation

- [Extension API Reference](/reference/extension-api)
- [Message Pipeline Design](/design/message-pipeline)
- [Message Format Reference](/reference/message-format)
