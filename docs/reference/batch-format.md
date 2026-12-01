---
title: Batch & Debounce Envelope Format
description: Inbound debounce batching (createInboundDebouncer), batched message IDs, and Cron run-log pagination records
---

# Batch & Debounce Envelope Format

When multiple rapid messages arrive from the same sender and conversation within the configured quiet window, CoreBlow's inbound debouncer merges them into a single batched turn before invoking the agent runtime.

## Inbound Debouncer Contract (`src/auto-reply/inbound-debounce.ts`)

`createInboundDebouncer<T>` buffers items keyed by `buildKey(item)` until `debounceMs` elapses without a new message:

| Parameter | Type | Default / Behavior |
| --- | --- | --- |
| `debounceMs` | `number` | Precedence: `overrideMs` → `messages.inbound.byChannel[channel]` → `messages.inbound.debounceMs` → `0` |
| `maxTrackedKeys` | `number` | Caps buffered keys in memory (`DEFAULT_MAX_TRACKED_KEYS = 2048`) |
| `buildKey` | `(item: T) => string \| null \| undefined` | Groups rapid messages per conversation/sender key |
| `shouldDebounce` | `(item: T) => boolean` | Returns `false` when `hasMedia`, blank text, or `hasControlCommand` applies (`shouldDebounceTextInbound`) |
| `onFlush` | `(items: T[]) => Promise<void>` | Receives the ordered array `T[]` of debounced messages to combine into one turn |

## Batched Fields on `MsgContext` (`src/auto-reply/templating.ts`)

When multiple inbound platform messages are coalesced into one turn, `MsgContext` preserves both the combined text and individual platform message IDs:

| Field | Type | Description |
| --- | --- | --- |
| `MessageSids` | `string[]?` | All coalesced platform message IDs included in the debounced batch |
| `MessageSidFirst` | `string?` | First platform message ID in the batch |
| `MessageSidLast` | `string?` | Final platform message ID in the batch |
| `InboundHistory` | `Array<{ sender: string; body: string; timestamp?: number }>` | Chronological context entries appended ahead of the prompt |

## OpenAI / HTTP JSON Batch & Response Envelope

Programmatic workflows querying Gateway HTTP APIs (`/v1/chat/completions`, `/tools/invoke`) and `coreblow agent --json` receive standard structured JSON envelopes (`ok`, `result`, `error`, `usage`) or SSE streaming chunks (`[DONE]`).

## Related Pages

- [Channel Rate Limiting & Debouncing](/channels/channel-rate-limiting) — Debounce bypass rules & stream throttling
- [Message Format Reference](/reference/message-format) — Full `MsgContext` schema
