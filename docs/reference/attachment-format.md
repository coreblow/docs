---
title: Attachment Format Reference
description: Canonical RawAttachment, ProcessedAttachment, AttachmentPipelineConfig, and MediaKind limits in CoreBlow
---

# Attachment Format Reference

CoreBlow normalizes inbound and outbound attachments from all messaging channels through `src/media/attachments.ts` and `src/media/constants.ts` before storing local artifacts or injecting descriptions into agent prompts.

## `RawAttachment` (`src/media/attachments.ts`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `url` | `string` | Optional | Remote download URL (subject to SSRF & fetch size guards) |
| `buffer` | `Buffer` | Optional | In-memory binary payload |
| `base64` | `string` | Optional | Base64-encoded binary payload (`sniff-mime-from-base64.ts`) |
| `filename` | `string` | Required | Original attachment filename |
| `mimeType` | `string` | Required | Declared or sniffed MIME content type |
| `size` | `number` | Required | Byte size |
| `channel` | `string` | Required | Originating channel plugin ID |

## `ProcessedAttachment`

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

## Default Media Limits (`src/media/constants.ts`)

| Constant | Value | Applies To |
| --- | --- | --- |
| `MAX_IMAGE_BYTES` | `6 MiB` (`6291456`) | `image/*` |
| `MAX_AUDIO_BYTES` | `16 MiB` (`16777216`) | `audio/*` |
| `MAX_VIDEO_BYTES` | `16 MiB` (`16777216`) | `video/*` |
| `MAX_DOCUMENT_BYTES` | `100 MiB` (`104857600`) | `application/pdf`, `text/*`, `application/*` |
| `AttachmentPipelineConfig.maxFileSize` | `50 MiB` (`52428800`) | Default attachment pipeline cache ceiling |

## Related Pages

- [Channel Media Handling](/channels/channel-media-handling) — Validation, SSRF guards, and outbound roots
- [Message Format Reference](/reference/message-format) — `MediaPath`, `MediaPaths`, `MediaType`, and `MediaUrl` fields on `MsgContext`
