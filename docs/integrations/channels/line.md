---
title: "LINE"
description: "Connect CoreBlow to LINE Official Account Messaging API channels using HMAC-verified webhooks"
read_when:
  - Connecting or configuring CoreBlow with LINE
  - Troubleshooting line setup or pairing issues
---

# LINE

The `line` channel plugin connects CoreBlow to **LINE Official Accounts** through the LINE Messaging API (`LINE_CHANNEL_ACCESS_TOKEN` and `LINE_CHANNEL_SECRET`), verifying `x-line-signature` headers on inbound webhook events and dispatching rich text/flex replies.

## Prerequisites

1. Create a **Messaging API** channel in the LINE Developers Console.
2. Issue a long-lived **Channel access token** (`LINE_CHANNEL_ACCESS_TOKEN`) and copy the **Channel secret** (`LINE_CHANNEL_SECRET`).
3. Set the LINE Webhook URL to your Gateway HTTPS endpoint (for example `https://gateway.example.com/line/webhook`) and enable **Use webhook**.

## Quick Setup

### Environment Variables & Configuration (`coreblow.json`)

```bash
export LINE_CHANNEL_ACCESS_TOKEN="<channel-access-token>"
export LINE_CHANNEL_SECRET="<channel-secret>"
```

```json5
{
  channels: {
    line: {
      enabled: true,
      channelAccessToken: { source: "env", provider: "default", id: "LINE_CHANNEL_ACCESS_TOKEN" },
      channelSecret: { source: "env", provider: "default", id: "LINE_CHANNEL_SECRET" },
      dmPolicy: "pairing",
    },
  },
}
```

## Pairing & Security

- Inbound LINE events are cryptographically checked against `LINE_CHANNEL_SECRET` before entering the agent loop.
- First-time 1:1 senders are gated by `dmPolicy: "pairing"` (`coreblow pairing approve line <CODE>`).

## Related Pages

- [Webhook Patterns](/integrations/channels/threading-and-webhooks) — Signed HTTPS webhook routing
- [Channel Security](/integrations/channels/security-and-pairing) — DM pairing & allowlist management
