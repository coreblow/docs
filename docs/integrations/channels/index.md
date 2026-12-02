---
title: "Channels Overview"
description: "Messaging channel extensions in CoreBlow — per-channel-peer DM isolation, Pairing Guard (coreblow pairing), multi-agent routing, and bot management."
read_when:
  - Connecting messaging platforms to CoreBlow
  - Checking configured channels with coreblow channels status --probe
---

# Channels Overview

CoreBlow connects local and self-hosted agents directly to **`24+` real messaging platforms** (`extensions/*`) through a unified channel adapter contract, enforcing cryptographic Pairing Guard checks, `dmScope: "per-channel-peer"` isolation, and Trust Zone ingress framing cleanly across platforms.

## Managing Channels, Bots & DM Pairing

```bash
# Add and configure a channel account interactively
coreblow channels add

# Inspect configured channel status and run live probes
coreblow channels status --probe
coreblow bots

# Approve pending 8-character DM pairing requests
coreblow pairing list
coreblow pairing approve telegram ABCD2345
```

## Supported Channel Platforms

- **Team Chat & Developer Communities**: [Discord](/integrations/channels/discord), [Slack](/integrations/channels/slack), [Microsoft Teams](/integrations/channels/msteams), [Google Chat](/integrations/channels/googlechat), [Mattermost](/integrations/channels/mattermost), [Nextcloud Talk](/integrations/channels/nextcloud-talk), [Synology Chat](/integrations/channels/synology-chat).
- **Direct & Encrypted Messengers**: [Telegram](/integrations/channels/telegram), [WhatsApp](/integrations/channels/whatsapp), [Signal](/integrations/channels/signal), [iMessage](/integrations/channels/imessage), [BlueBubbles](/integrations/channels/bluebubbles), [Matrix](/integrations/channels/matrix), [Zalo](/integrations/channels/zalo), [LINE](/integrations/channels/line), [Feishu](/integrations/channels/feishu).
- **Open & Streaming Protocols**: [IRC](/integrations/channels/irc), [Nostr](/integrations/channels/nostr), [Tlon](/integrations/channels/tlon), [Twitch](/integrations/channels/twitch), [Voice Calls](/integrations/channels/voice), [MQTT Telemetry](/integrations/channels/mqtt).

## Core Architecture & Safety Topics

- [Channels Concept & Trust Zones](/user-guide/channels-overview)
- [Channel Abstraction Design](/user-guide/channels-overview)
- [Multi-Channel Routing (`resolve-route.ts`)](/integrations/channels/routing-and-bridges)
- [Channel Security & Pairing Guard](/integrations/channels/security-and-pairing)
