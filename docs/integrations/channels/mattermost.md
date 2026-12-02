---
title: "Mattermost"
description: "Connect CoreBlow to self-hosted or cloud Mattermost workspaces with Bot tokens and WebSocket/REST streaming"
read_when:
  - Connecting or configuring CoreBlow with Mattermost
  - Troubleshooting mattermost setup or pairing issues
---

# Mattermost

The `mattermost` channel plugin connects CoreBlow to self-hosted or cloud **Mattermost** servers using a Bot Account access token and WebSocket event stream.

## Prerequisites

1. Enable **Bot Account Creation** in Mattermost System Console (**Integrations → Bot Accounts**).
2. Create a bot account, assign **post:all** / channel permissions as needed, and copy the Bot Access Token (`MATTERMOST_BOT_TOKEN`).
3. Note your server base URL (`MATTERMOST_URL`, for example `https://chat.example.org`).

## Quick Setup

### Environment Variables & CLI

```bash
export MATTERMOST_URL="https://chat.example.org"
export MATTERMOST_BOT_TOKEN="<bot-token>"

coreblow channels add \
  --channel mattermost \
  --url "$MATTERMOST_URL" \
  --token "$MATTERMOST_BOT_TOKEN"
coreblow channels status --probe
```

### Configuration (`coreblow.json`)

```json5
{
  channels: {
    mattermost: {
      enabled: true,
      baseUrl: "https://chat.example.org",
      botToken: { source: "env", provider: "default", id: "MATTERMOST_BOT_TOKEN" },
      dmPolicy: "pairing",
    },
  },
}
```

## Pairing & Thread Behavior

- Direct messages from unapproved Mattermost users trigger `dmPolicy: "pairing"` (`coreblow pairing approve mattermost <CODE>`).
- Replies in Mattermost channel threads preserve `root_id` via `MessageThreadId` so discussions remain threaded.

## Related Pages

- [Multi-Channel Routing](/integrations/channels/routing-and-bridges) — Route specific Mattermost channels or accounts to specialized agents
- [Channel Threading](/integrations/channels/threading-and-webhooks) — Threaded conversation handling
