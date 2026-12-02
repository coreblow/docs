---
title: Message Format Reference (`MsgContext`)
description: Complete canonical field specification for inbound/outbound CoreBlow MsgContext, WebhookInboundMessage, and reply routing metadata
---

# Message Format Reference (`MsgContext`)

Every channel plugin, webhook adapter, and internal session ingress normalizes messages into **`MsgContext`** (`src/auto-reply/templating.ts`) before passing them through mention gating, command detection, memory recall, and model execution.

## Core Body & Command Fields

| Field | Type | Description |
| --- | --- | --- |
| `Body` | `string?` | Normalized message text |
| `BodyForAgent` | `string?` | Prompt body enriched with structural/history context (`\n` newlines) |
| `CommandBody` | `string?` | Clean body used for slash/text command parsing |
| `BodyForCommands` | `string?` | Highest-priority clean command text without history or sender labels |
| `InboundEventKind` | `InboundEventKind?` | Typed inbound event classification |
| `InboundHistory` | `Array<{ sender, body, timestamp? }>?` | Recent structured chat history entries |
| `MaxChars` | `number?` | Optional outbound chunk limit hint |

## Identity, Routing & Reply Target Fields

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

## Sender, Mention & Authorization Metadata

| Field | Type | Description |
| --- | --- | --- |
| `SenderId`, `SenderName`, `SenderUsername`, `SenderTag`, `SenderE164` | `string?` | Normalized sender identifiers from the transport |
| `WasMentioned`, `ExplicitlyMentionedBot` | `boolean?` | Whether the bot was directly mentioned |
| `ImplicitMentionKinds` | `readonly string[]?` | `"reply_to_bot"`, `"quoted_bot"`, `"bot_thread_participant"`, or `"native"` |
| `CommandAuthorized` | `boolean?` | Outcome of `resolveControlCommandGate` |
| `UntrustedContext` | `string[]?` | Untrusted external metadata isolated from system instructions |
| `InputProvenance` | `InputProvenance?` | System-attached origin/provenance metadata |

## Attachment & Media Understanding Fields

`MediaPath` / `MediaPaths`, `MediaUrl` / `MediaUrls`, `MediaType` / `MediaTypes`, `Transcript`, `MediaUnderstanding`, `MediaUnderstandingDecisions`, `Sticker`, and `StickerMediaIncluded` carry normalized attachments from the [Attachment Pipeline](/reference/attachment-format).

## Related Pages

- [Channel Abstraction](/user-guide/channels-overview) — How adapters normalize platform events into `MsgContext`
- [Attachment Format Reference](/reference/attachment-format) — `RawAttachment` & `ProcessedAttachment` schemas
- [Batch & Debounce Envelope Format](/reference/batch-format) — Coalesced `MessageSids` & debouncing
