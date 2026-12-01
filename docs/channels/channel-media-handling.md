---
title: Channel Media Handling
description: Inbound media validation, MIME classification, size limits, and outbound attachment delivery
---

# Channel Media Handling

CoreBlow normalizes inbound and outbound media across messaging channels through the `src/media/` pipeline so images, audio notes, videos, and documents are validated, sanitized, and size-checked before reaching an agent turn or leaving the Gateway.

## Size Bounds by Media Kind

`src/media/constants.ts` classifies MIME types via `mediaKindFromMime(mime)` and enforces default maximum byte limits per category via `maxBytesForKind(kind)`:

| `MediaKind` | Matched MIME Prefixes / Types | Default Max Size Constant | Value |
| --- | --- | --- | --- |
| `"image"` | `image/*` | `MAX_IMAGE_BYTES` | `6 MiB` (`6 * 1024 * 1024`) |
| `"audio"` | `audio/*` | `MAX_AUDIO_BYTES` | `16 MiB` (`16 * 1024 * 1024`) |
| `"video"` | `video/*` | `MAX_VIDEO_BYTES` | `16 MiB` (`16 * 1024 * 1024`) |
| `"document"` | `application/pdf`, `text/*`, `application/*` | `MAX_DOCUMENT_BYTES` | `100 MiB` (`100 * 1024 * 1024`) |

Individual channel transports may enforce tighter platform limits (for example WhatsApp, Telegram, or Slack payload caps) during upload or download.

## Inbound Media Pipeline

1. **Path & SSRF Policy (`src/media/inbound-path-policy.ts`, `src/media/fetch.ts`)** — Remote media URLs and local temporary paths are constrained to approved roots (`src/media/local-roots.ts`) and read using bounded streams (`src/media/read-response-with-limit.ts`).
2. **MIME Sniffing & Sanitization (`src/media/mime.ts`, `src/media/sniff-mime-from-base64.ts`, `src/media/image-sanitization.ts`)** — Binary headers are sniffed so spoofed extensions or oversized image buffers are rejected or re-encoded before model ingestion.
3. **PDF & Audio Processing (`src/media/pdf-extract.ts`, `src/media/audio.ts`, `src/media/ffmpeg-exec.ts`)** — Documents and voice notes are extracted or transcoded under strict ffmpeg resource caps (`src/media/ffmpeg-limits.ts`).
4. **Media Storage (`src/media/store.ts`)** — Validated payloads are written to the managed Gateway media store and attached to `MsgContext` via `MediaPath` / `MediaPaths`, `MediaType` / `MediaTypes`, and `MediaUrl` / `MediaUrls`.

## Outbound Attachment Delivery

Outbound media passes through `src/media/outbound-attachment.ts` and `src/media/local-media-access.ts`. Local paths must reside within approved workspace/sandbox/media roots; otherwise delivery fails closed rather than reading arbitrary host files.

```bash
coreblow message send \
  --channel telegram \
  --target 123456789 \
  --message "Deployment chart attached." \
  --media ./reports/summary.png
```

## Inbound Debounce & Media Turns

In `src/channels/inbound-debounce-policy.ts`, `shouldDebounceTextInbound` returns `false` whenever `hasMedia: true` so attachments are never silently merged into or delayed behind plain-text debounce timers.

## Related Pages

- [Attachment Format](/reference/attachment-format) — Normalized attachment schema fields
- [Message Format](/reference/message-format) — `MsgContext` media fields and payload normalization
- [Channel Rate Limiting](/channels/channel-rate-limiting) — Inbound debouncing and stream throttling
