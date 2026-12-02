---
title: "Message Context (MsgContext), Attachments & Batch Envelopes"
description: "Canonical MsgContext inbound/outbound structures, RawAttachment/ProcessedAttachment media caps, debouncer batch fields, and API response envelopes."
read_when:
  - Inspecting MsgContext fields, inbound media validation caps, or batch message formats
---

# Message Context (MsgContext), Attachments & Batch Envelopes

Canonical MsgContext inbound/outbound structures, RawAttachment/ProcessedAttachment media caps, debouncer batch fields, and API response envelopes.

## Message Format Reference (`MsgContext`)

Every channel plugin, webhook adapter, and internal session ingress normalizes messages into **`MsgContext`** (`src/auto-reply/templating.ts`) before passing them through mention gating, command detection, memory recall, and model execution.

### Core Body & Command Fields

| Field | Type | Description |
| --- | --- | --- |
| `Body` | `string?` | Normalized message text |
| `BodyForAgent` | `string?` | Prompt body enriched with structural/history context (`\n` newlines) |
| `CommandBody` | `string?` | Clean body used for slash/text command parsing |
| `BodyForCommands` | `string?` | Highest-priority clean command text without history or sender labels |
| `InboundEventKind` | `InboundEventKind?` | Typed inbound event classification |
| `InboundHistory` | `Array<{ sender, body, timestamp? }>?` | Recent structured chat history entries |
| `MaxChars` | `number?` | Optional outbound chunk limit hint |

### Identity, Routing & Reply Target Fields

| Field | Type | Description |
| --- | --- | --- |
| `Surface` | `string?` | Canonical transport surface label (e.g. `discord`, `slack`, `telegram`) — preferred over `Provider` |
| `Provider` | `string?` | Legacy/provider label |
| `AccountId` | `string?` | Multi-account identifier (default `"default"`) |
| `SessionKey` / `ParentSessionKey` | `string?` | Target Gateway session key and parent thread session key |
| `OriginatingChannel` | `OriginatingChannelType?` | Authoritative channel to receive replies |
| `OriginatingTo` | `string?` | Authoritative chat/channel/user target for outbound replies |
| `MessageThreadId` | `string \| number?` | Native thread/topic identifier (`thread_ts`, Telegram `message_thread_id`, Matrix root event) |
| `NativeChannelId` | `string?` | Platform-native room/DM ID |
| `RootMessageId` | `string?` | First message ID in a thread for root reconstruction |

### Sender, Mention & Authorization Metadata

| Field | Type | Description |
| --- | --- | --- |
| `SenderId`, `SenderName`, `SenderUsername`, `SenderTag`, `SenderE164` | `string?` | Normalized sender identifiers from the transport |
| `WasMentioned`, `ExplicitlyMentionedBot` | `boolean?` | Whether the bot was directly mentioned |
| `ImplicitMentionKinds` | `readonly string[]?` | `"reply_to_bot"`, `"quoted_bot"`, `"bot_thread_participant"`, or `"native"` |
| `CommandAuthorized` | `boolean?` | Outcome of `resolveControlCommandGate` |
| `UntrustedContext` | `string[]?` | Untrusted external metadata isolated from system instructions |
| `InputProvenance` | `InputProvenance?` | System-attached origin/provenance metadata |

### Attachment & Media Understanding Fields

`MediaPath` / `MediaPaths`, `MediaUrl` / `MediaUrls`, `MediaType` / `MediaTypes`, `Transcript`, `MediaUnderstanding`, `MediaUnderstandingDecisions`, `Sticker`, and `StickerMediaIncluded` carry normalized attachments from the [Attachment Pipeline](/reference/formats/messages-and-attachments).

## Attachment Format Reference

CoreBlow normalizes inbound and outbound attachments from all messaging channels through `src/media/attachments.ts` and `src/media/constants.ts` before storing local artifacts or injecting descriptions into agent prompts.

### `RawAttachment` (`src/media/attachments.ts`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `url` | `string` | Optional | Remote download URL (subject to SSRF & fetch size guards) |
| `buffer` | `Buffer` | Optional | In-memory binary payload |
| `base64` | `string` | Optional | Base64-encoded binary payload (`sniff-mime-from-base64.ts`) |
| `filename` | `string` | Required | Original attachment filename |
| `mimeType` | `string` | Required | Declared or sniffed MIME content type |
| `size` | `number` | Required | Byte size |
| `channel` | `string` | Required | Originating channel plugin ID |

### `ProcessedAttachment`

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique processed media ID |
| `type` | `"image" \| "audio" \| "video" \| "document" \| "unknown"` | Normalized `MediaKind` category |
| `filename` | `string` | Sanitized filename (`src/media/file-name.ts`) |
| `mimeType` | `string` | Validated MIME type after header sniffing |
| `size` | `number` | Stored byte count |
| `localPath` | `string` | Validated local Gateway media store path |
| `description` | `string?` | Optional vision model image summary (`autoDescribeImages`) |
| `transcription` | `string?` | Optional speech-to-text transcript (`autoTranscribeAudio`) |
| `text` | `string?` | Extracted plain text (for example via `pdf-extract.ts`) |
| `duration` | `number?` | Media duration in seconds (audio/video) |
| `cached` | `boolean` | Whether result was served from cache (`cacheTTLMs`) |
| `processedAt` | `number` | Epoch timestamp in milliseconds |

### Default Media Limits (`src/media/constants.ts`)

| Constant | Value | Applies To |
| --- | --- | --- |
| `MAX_IMAGE_BYTES` | `6 MiB` (`6291456`) | `image/*` |
| `MAX_AUDIO_BYTES` | `16 MiB` (`16777216`) | `audio/*` |
| `MAX_VIDEO_BYTES` | `16 MiB` (`16777216`) | `video/*` |
| `MAX_DOCUMENT_BYTES` | `100 MiB` (`104857600`) | `application/pdf`, `text/*`, `application/*` |
| `AttachmentPipelineConfig.maxFileSize` | `50 MiB` (`52428800`) | Default attachment pipeline cache ceiling |

## Batch & Debounce Envelope Format

When multiple rapid messages arrive from the same sender and conversation within the configured quiet window, CoreBlow's inbound debouncer merges them into a single batched turn before invoking the agent runtime.

### Inbound Debouncer Contract (`src/auto-reply/inbound-debounce.ts`)

`createInboundDebouncer<T>` buffers items keyed by `buildKey(item)` until `debounceMs` elapses without a new message:

| Parameter | Type | Default / Behavior |
| --- | --- | --- |
| `debounceMs` | `number` | Precedence: `overrideMs` → `messages.inbound.byChannel[channel]` → `messages.inbound.debounceMs` → `0` |
| `maxTrackedKeys` | `number` | Caps buffered keys in memory (`DEFAULT_MAX_TRACKED_KEYS = 2048`) |
| `buildKey` | `(item: T) => string \| null \| undefined` | Groups rapid messages per conversation/sender key |
| `shouldDebounce` | `(item: T) => boolean` | Returns `false` when `hasMedia`, blank text, or `hasControlCommand` applies (`shouldDebounceTextInbound`) |
| `onFlush` | `(items: T[]) => Promise<void>` | Receives the ordered array `T[]` of debounced messages to combine into one turn |

### Batched Fields on `MsgContext` (`src/auto-reply/templating.ts`)

When multiple inbound platform messages are coalesced into one turn, `MsgContext` preserves both the combined text and individual platform message IDs:

| Field | Type | Description |
| --- | --- | --- |
| `MessageSids` | `string[]?` | All coalesced platform message IDs included in the debounced batch |
| `MessageSidFirst` | `string?` | First platform message ID in the batch |
| `MessageSidLast` | `string?` | Final platform message ID in the batch |
| `InboundHistory` | `Array<{ sender: string; body: string; timestamp?: number }>` | Chronological context entries appended ahead of the prompt |

### OpenAI / HTTP JSON Batch & Response Envelope

Programmatic workflows querying Gateway HTTP APIs (`/v1/chat/completions`, `/tools/invoke`) and `coreblow agent --json` receive standard structured JSON envelopes (`ok`, `result`, `error`, `usage`) or SSE streaming chunks (`[DONE]`).

## Response Format Reference

CoreBlow standardizes synchronous response payloads across WebSocket RPC calls, OpenAI-compatible HTTP endpoints, and federated A2A handlers.

### WebSocket JSON-RPC Response Frame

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

### OpenAI HTTP Response (`/v1/chat/completions`)

Returns standard `chat.completion` envelopes containing `id`, `object`, `created`, `model`, `choices` (`finish_reason`, `message`), and normalized `usage` counts (`prompt_tokens`, `completion_tokens`, `total_tokens`).

### A2A JSON-RPC 2.0 Response (`POST /a2a`)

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

- [Formats Reference Index](/reference/formats)
- [Channel Media & Reactions](/integrations/channels/media-and-reactions)
