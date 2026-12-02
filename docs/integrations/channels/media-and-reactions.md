---
title: "Channel Media, Reactions & Rate Limiting"
description: "Inbound/outbound attachment limits (6 MiB images, 16 MiB audio/video, 100 MiB documents), emoji reaction sync, and adaptive channel throttling."
read_when:
  - Debugging rejected channel file uploads or MIME limits
  - Tuning outbound rate limits and emoji acknowledgment reactions
---

# Channel Media, Reactions & Rate Limiting

Inbound/outbound attachment limits (6 MiB images, 16 MiB audio/video, 100 MiB documents), emoji reaction sync, and adaptive channel throttling.

## Channel Media Handling

CoreBlow normalizes inbound and outbound media across messaging channels through the `src/media/` pipeline so images, audio notes, videos, and documents are validated, sanitized, and size-checked before reaching an agent turn or leaving the Gateway.

### Size Bounds by Media Kind

`src/media/constants.ts` classifies MIME types via `mediaKindFromMime(mime)` and enforces default maximum byte limits per category via `maxBytesForKind(kind)`:

| `MediaKind` | Matched MIME Prefixes / Types | Default Max Size Constant | Value |
| --- | --- | --- | --- |
| `"image"` | `image/*` | `MAX_IMAGE_BYTES` | `6 MiB` (`6 * 1024 * 1024`) |
| `"audio"` | `audio/*` | `MAX_AUDIO_BYTES` | `16 MiB` (`16 * 1024 * 1024`) |
| `"video"` | `video/*` | `MAX_VIDEO_BYTES` | `16 MiB` (`16 * 1024 * 1024`) |
| `"document"` | `application/pdf`, `text/*`, `application/*` | `MAX_DOCUMENT_BYTES` | `100 MiB` (`100 * 1024 * 1024`) |

Individual channel transports may enforce tighter platform limits (for example WhatsApp, Telegram, or Slack payload caps) during upload or download.

### Inbound Media Pipeline

1. **Path & SSRF Policy (`src/media/inbound-path-policy.ts`, `src/media/fetch.ts`)** — Remote media URLs and local temporary paths are constrained to approved roots (`src/media/local-roots.ts`) and read using bounded streams (`src/media/read-response-with-limit.ts`).
2. **MIME Sniffing & Sanitization (`src/media/mime.ts`, `src/media/sniff-mime-from-base64.ts`, `src/media/image-sanitization.ts`)** — Binary headers are sniffed so spoofed extensions or oversized image buffers are rejected or re-encoded before model ingestion.
3. **PDF & Audio Processing (`src/media/pdf-extract.ts`, `src/media/audio.ts`, `src/media/ffmpeg-exec.ts`)** — Documents and voice notes are extracted or transcoded under strict ffmpeg resource caps (`src/media/ffmpeg-limits.ts`).
4. **Media Storage (`src/media/store.ts`)** — Validated payloads are written to the managed Gateway media store and attached to `MsgContext` via `MediaPath` / `MediaPaths`, `MediaType` / `MediaTypes`, and `MediaUrl` / `MediaUrls`.

### Outbound Attachment Delivery

Outbound media passes through `src/media/outbound-attachment.ts` and `src/media/local-media-access.ts`. Local paths must reside within approved workspace/sandbox/media roots; otherwise delivery fails closed rather than reading arbitrary host files.

```bash
coreblow message send \
  --channel telegram \
  --target 123456789 \
  --message "Deployment chart attached." \
  --media ./reports/summary.png
```

### Inbound Debounce & Media Turns

In `src/channels/inbound-debounce-policy.ts`, `shouldDebounceTextInbound` returns `false` whenever `hasMedia: true` so attachments are never silently merged into or delayed behind plain-text debounce timers.

## Channel Reactions & Ack Indicators

CoreBlow gives users visual feedback inside native chat apps using two complementary mechanisms in `src/channels/`: **acknowledgement (ack) reactions** when a message is accepted, and **status reactions** that track tool execution, coding, web lookups, compaction, stalls, and completion.

### Acknowledgement Reaction Scoping

`shouldAckReaction` (`src/channels/ack-reactions.ts`) determines whether a channel adapter reacts to an inbound message based on `AckReactionScope`:

| Scope | Behavior |
| --- | --- |
| `"group-mentions"` (default) | Reacts only in mentionable group chats where `requireMention` and `canDetectMention` hold and the bot was mentioned (or bypassed mention gating) |
| `"all"` | Reacts to all direct and group messages handled by the agent |
| `"direct"` | Reacts only in 1:1 direct messages |
| `"group-all"` | Reacts to all handled group messages regardless of mention requirements |
| `"off"` / `"none"` | Disables ack reactions completely |

For WhatsApp (`shouldAckReactionForWhatsApp`), reaction gating additionally accepts `WhatsAppAckReactionMode`: `"always"`, `"mentions"`, or `"never"`, along with `directEnabled`. Adapters can also clear the temporary ack emoji after replying via `removeAckReactionAfterReply`.

### Lifecycle Status Reactions

`StatusReactionAdapter` and `StatusReactionController` (`src/channels/status-reactions.ts`) update a reaction on the triggering message to reflect live agent progress:

| State | Method | Default Emoji (`DEFAULT_EMOJIS`) |
| --- | --- | --- |
| Queued | `setQueued()` | `👀` |
| Thinking | `setThinking()` | `🤔` |
| General Tool | `setTool()` | `🔥` |
| Coding Tool (`exec`, `process`, `read`, `write`, ...) | `setTool("exec")` | `👨‍💻` |
| Web Tool | `setTool("web_search")` | `⚡` |
| Context Compaction | `setCompacting()` | `✍` |
| Soft Stall (`stallSoftMs`: 10s) | Automatic timer | `⏳` |
| Hard Stall (`stallHardMs`: 30s) | Automatic timer | `⚠️` |
| Completed | `setDone()` | `✅` |
| Failed | `setError()` | `❌` |

### Debounce & Timing Defaults (`DEFAULT_TIMING`)

- `debounceMs: 700` — Smooths rapid transitions between thinking and tool states so platforms do not hit reaction rate limits.
- `stallSoftMs: 10000` / `stallHardMs: 30000` — Surfaces long-running step indicators automatically if a model or tool call pauses.
- `doneHoldMs: 1500` / `errorHoldMs: 2500` — Hold durations available to adapters before clearing or restoring the initial emoji.

On platforms that only allow one reaction per bot or retain previous reactions (such as Discord), the adapter implements optional `removeReaction(emoji)` alongside `setReaction(emoji)` to swap emojis cleanly.

## Channel Rate Limiting & Debouncing

CoreBlow protects both the Gateway model queue and upstream platform APIs (Discord, Slack, Telegram, WhatsApp, and Matrix rate limits) through four cooperating layers: **inbound debouncing**, **per-sender security rate limits**, **duplicate spam suppression**, and **outbound draft-stream throttling**.

### 1. Per-Sender Sliding Window & Spam Suppression

`ChannelSecurityGuard` (`src/channels/security.ts`) inspects inbound user traffic before dispatch:

| Guard Setting | Default Value | Behavior |
| --- | --- | --- |
| `rateLimitMax` | `30` | Maximum inbound messages allowed per sender within `rateLimitWindowMs` |
| `rateLimitWindowMs` | `60000` (`60s`) | Sliding window duration per `senderId` |
| `maxMessageSize` | `32768` (`32 KiB`) | Maximum permitted inbound text byte length |
| `detectSpam` | `true` | Rejects identical repeated messages from the same sender inside `spamWindowMs` |
| `spamWindowMs` | `5000` (`5s`) | Window used for duplicate message detection |

Requests that exceed `rateLimitMax` or trigger `detectSpam` are rejected immediately with `allowed: false` before spawning an agent run.

### 2. Inbound Turn Debouncing

Users frequently split a single thought across multiple rapid chat messages. `createChannelInboundDebouncer` (`src/channels/inbound-debounce-policy.ts`) buffers consecutive text turns and merges them after a short quiet period:

- **Bypass rules (`shouldDebounceTextInbound`)** — Debouncing is skipped when:
  - `allowDebounce === false`
  - `hasMedia` is `true`
  - Message text is empty or whitespace-only
  - The message starts with a recognized control command (`hasControlCommand(...)`), such as `/stop`, `/new`, or `/status`
- **Channel overrides** — Adapters can configure a channel-wide default or per-channel override via `resolveInboundDebounceMs({ cfg, channel, overrideMs })`.

### 3. Outbound Draft Stream Throttling

Live token streaming into chat APIs uses `createDraftStreamLoop` (`src/channels/draft-stream-loop.ts`):

- Partial edits are rate-limited by `throttleMs` so rapid LLM token chunks coalesce into spaced API updates.
- Only one HTTP edit request (`inFlightPromise`) is active at a time per draft message; newer tokens replace `pendingText` while a request is in flight rather than queueing stale intermediate snapshots.

### 4. Loop Protection

`getBotChannelsStatus` (`src/cli/bots-cli.ts`) tracks `loopProtection` per channel so bot-authored messages and self-echoes are filtered by adapters before re-entering the agent loop.

## Related Documentation

- [Attachment Format Reference](/reference/formats/messages-and-attachments)
- [Channels Overview](/integrations/channels)
