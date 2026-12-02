---
title: "Nextcloud Talk"
description: "Connect CoreBlow to Nextcloud Talk rooms via signed Bot API webhooks and NEXTCLOUD_TALK_BOT_SECRET"
read_when:
  - Connecting or configuring CoreBlow with Nextcloud Talk
  - Troubleshooting nextcloud-talk setup or pairing issues
---

# Nextcloud Talk

The `nextcloud-talk` channel plugin bridges CoreBlow to **Nextcloud Talk** (`spreed`) bot webhooks, enabling private self-hosted team rooms and direct conversations authenticated via HMAC shared secret.

## Prerequisites

1. On your Nextcloud instance, register a Nextcloud Talk bot with `occ talk:bot:install` pointing at your Gateway webhook URL and sharing a high-entropy bot secret (`NEXTCLOUD_TALK_BOT_SECRET`).
2. Add the registered bot to one or more Nextcloud Talk conversations (`occ talk:bot:setup`).

## Quick Setup

### Environment Variable & Configuration (`coreblow.json`)

```bash
export NEXTCLOUD_TALK_BOT_SECRET="<shared-bot-secret>"
```

```json5
{
  channels: {
    "nextcloud-talk": {
      enabled: true,
      baseUrl: "https://cloud.example.org",
      botSecret: { source: "env", provider: "default", id: "NEXTCLOUD_TALK_BOT_SECRET" },
      dmPolicy: "pairing",
    },
  },
}
```

> **Note:** Setting `COREBLOW_DEBUG_NEXTCLOUD_TALK_ACCOUNTS=1` enables verbose account resolution logging when troubleshooting multi-instance setups.

## Related Pages

- [Webhook Patterns](/integrations/channels/threading-and-webhooks) — Signed webhook routing and reverse proxies
- [Channel Security](/integrations/channels/security-and-pairing) — DM pairing & room access control
