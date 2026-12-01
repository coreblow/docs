---
title: Channel Rate Limiting & Debouncing
description: Inbound message debouncing, per-sender sliding-window rate limits, spam suppression, and outbound stream throttling
---

# Channel Rate Limiting & Debouncing

CoreBlow protects both the Gateway model queue and upstream platform APIs (Discord, Slack, Telegram, WhatsApp, and Matrix rate limits) through four cooperating layers: **inbound debouncing**, **per-sender security rate limits**, **duplicate spam suppression**, and **outbound draft-stream throttling**.

## 1. Per-Sender Sliding Window & Spam Suppression

`ChannelSecurityGuard` (`src/channels/security.ts`) inspects inbound user traffic before dispatch:

| Guard Setting | Default Value | Behavior |
| --- | --- | --- |
| `rateLimitMax` | `30` | Maximum inbound messages allowed per sender within `rateLimitWindowMs` |
| `rateLimitWindowMs` | `60000` (`60s`) | Sliding window duration per `senderId` |
| `maxMessageSize` | `32768` (`32 KiB`) | Maximum permitted inbound text byte length |
| `detectSpam` | `true` | Rejects identical repeated messages from the same sender inside `spamWindowMs` |
| `spamWindowMs` | `5000` (`5s`) | Window used for duplicate message detection |

Requests that exceed `rateLimitMax` or trigger `detectSpam` are rejected immediately with `allowed: false` before spawning an agent run.

## 2. Inbound Turn Debouncing

Users frequently split a single thought across multiple rapid chat messages. `createChannelInboundDebouncer` (`src/channels/inbound-debounce-policy.ts`) buffers consecutive text turns and merges them after a short quiet period:

- **Bypass rules (`shouldDebounceTextInbound`)** — Debouncing is skipped when:
  - `allowDebounce === false`
  - `hasMedia` is `true`
  - Message text is empty or whitespace-only
  - The message starts with a recognized control command (`hasControlCommand(...)`), such as `/stop`, `/new`, or `/status`
- **Channel overrides** — Adapters can configure a channel-wide default or per-channel override via `resolveInboundDebounceMs({ cfg, channel, overrideMs })`.

## 3. Outbound Draft Stream Throttling

Live token streaming into chat APIs uses `createDraftStreamLoop` (`src/channels/draft-stream-loop.ts`):

- Partial edits are rate-limited by `throttleMs` so rapid LLM token chunks coalesce into spaced API updates.
- Only one HTTP edit request (`inFlightPromise`) is active at a time per draft message; newer tokens replace `pendingText` while a request is in flight rather than queueing stale intermediate snapshots.

## 4. Loop Protection

`getBotChannelsStatus` (`src/cli/bots-cli.ts`) tracks `loopProtection` per channel so bot-authored messages and self-echoes are filtered by adapters before re-entering the agent loop.

## Related Pages

- [Channel Security](/channels/channel-security) — Allowlists, blocklists, and injection checks
- [Bot Framework](/channels/bot-framework) — Shared channel runtime helpers
- [Batch Format](/reference/batch-format) — Batch and debounced envelope structure
