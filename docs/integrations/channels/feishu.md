---
title: "Feishu / Lark"
description: "Connect CoreBlow to Feishu and Lark Open Platform bots using App ID, App Secret, WebSocket events, and topic threading"
read_when:
  - Connecting or configuring CoreBlow with Feishu / Lark
  - Troubleshooting feishu setup or pairing issues
---

# Feishu / Lark

The `feishu` channel plugin connects CoreBlow to **Feishu** and **Lark** Open Platform bot applications (`FEISHU_APP_ID` and `FEISHU_APP_SECRET`), supporting persistent long connections or webhooks, rich card formatting, media uploads, and in-place topic thread context.

## Prerequisites

1. Create a custom app in the **Feishu Open Platform** (or Lark Developer Console) and enable **Bot** capability.
2. Grant permissions to read/send IM messages, group info, and upload images/files (`im:message`, `im:message:send_as_bot`, `im:resource`, etc.).
3. Subscribe to `im.message.receive_v1` events via WebSocket long connection (or configure your HTTPS Event Request URL).

## Quick Setup

### Environment Variables & Configuration (`coreblow.json`)

```bash
export FEISHU_APP_ID="cli_xxxxxxxxxxxxxxxx"
export FEISHU_APP_SECRET="<app-secret>"
```

```json5
{
  channels: {
    feishu: {
      enabled: true,
      appId: { source: "env", provider: "default", id: "FEISHU_APP_ID" },
      appSecret: { source: "env", provider: "default", id: "FEISHU_APP_SECRET" },
      dmPolicy: "pairing",
    },
  },
}
```

## Topic Threading & Pairing

- Together with Telegram, Feishu supports binding existing topic/thread conversations in place (`requiresNativeThreadContextForThreadHere("feishu") === false`).
- Direct messages from unfamiliar users are gated by [DM Pairing Guard](/integrations/channels/security-and-pairing):

```bash
coreblow pairing list --channel feishu
coreblow pairing approve feishu ABCD2345
```

## Related Pages

- [Channel Threading](/integrations/channels/threading-and-webhooks) — Topic placement and thread binding lifecycle
- [Channel Media Handling](/integrations/channels/media-and-reactions) — Document and image ingestion
