---
title: "Google Chat"
description: "Connect CoreBlow to Google Workspace Chat spaces via Service Account credentials and verified App Engine / HTTPS webhooks"
read_when:
  - Connecting or configuring CoreBlow with Google Chat
  - Troubleshooting googlechat setup or pairing issues
---

# Google Chat

The `googlechat` channel plugin integrates CoreBlow with **Google Workspace Chat** spaces and DMs using a Google Cloud service account and Google Chat HTTP App webhooks verified by audience (`app-url` or `project-number`).

## Prerequisites

1. Enable the **Google Chat API** in your Google Cloud project and configure your Chat App connection settings.
2. Create a Service Account key JSON file (`serviceAccountFile` or secret-backed JSON) with permission to call the Google Chat API.
3. Choose the Chat verification audience type:
   - `"app-url"` — full HTTPS webhook URL (for example `https://gateway.example.com/googlechat`)
   - `"project-number"` — numeric GCP project number (`audience`)

## Quick Setup

### CLI Registration

```bash
coreblow channels add \
  --channel googlechat \
  --audience-type app-url \
  --audience "https://gateway.example.com/googlechat" \
  --webhook-path "/googlechat"
```

### Configuration (`coreblow.json`)

```json5
{
  channels: {
    googlechat: {
      enabled: true,
      audienceType: "app-url",
      audience: "https://gateway.example.com/googlechat",
      webhookPath: "/googlechat",
      serviceAccountFile: "~/.coreblow/credentials/googlechat-sa.json",
      typingIndicator: "message",
      textChunkLimit: 4000,
      mediaMaxMb: 20,
      dmPolicy: "pairing",
    },
  },
}
```

## Key Settings (`extensions/googlechat/src/monitor.ts`)

- `textChunkLimit`: defaults to `4000` characters per outbound Chat card/message chunk.
- `mediaMaxMb`: defaults to `20` MB for inbound/outbound attachments.
- `typingIndicator`: defaults to `"message"`.
- `allowBots`: `false` by default to prevent bot loops (`loopProtection`).

## Related Pages

- [Webhook Patterns](/integrations/channels/threading-and-webhooks) — Exposing verified webhook routes cleanly
- [Channel Security](/integrations/channels/security-and-pairing) — DM pairing and bot-loop protection
