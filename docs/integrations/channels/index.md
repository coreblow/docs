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

- **Team Chat & Developer Communities**: [Discord](/channels/discord), [Slack](/channels/slack), [Microsoft Teams](/channels/msteams), [Google Chat](/channels/googlechat), [Mattermost](/channels/mattermost), [Nextcloud Talk](/channels/nextcloud-talk), [Synology Chat](/channels/synology-chat).
- **Direct & Encrypted Messengers**: [Telegram](/channels/telegram), [WhatsApp](/channels/whatsapp), [Signal](/channels/signal), [iMessage](/channels/imessage), [BlueBubbles](/channels/bluebubbles), [Matrix](/channels/matrix), [Zalo](/channels/zalo), [LINE](/channels/line), [Feishu](/channels/feishu).
- **Open & Streaming Protocols**: [IRC](/channels/irc), [Nostr](/channels/nostr), [Tlon](/channels/tlon), [Twitch](/channels/twitch), [Voice Calls](/channels/voice), [MQTT Telemetry](/channels/mqtt).

## Core Architecture & Safety Topics

- [Channels Concept & Trust Zones](/user-guide/channels-overview)
- [Channel Abstraction Design](/user-guide/channels-overview)
- [Multi-Channel Routing (`resolve-route.ts`)](/channels/multi-channel-routing)
- [Channel Security & Pairing Guard](/channels/channel-security)
