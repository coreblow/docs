---
title: Channel API
description: Channel status RPCs, inbound delivery, outbound messaging, and webhook triggers in the CoreBlow Gateway.
---

# Channel API

The Channel API connects messaging platforms (Telegram, Discord, Slack, WhatsApp Web, Signal, iMessage, Google Chat, MS Teams, Matrix, BlueBubbles, IRC, and extension channels) to the Gateway control plane.

## WebSocket Channel & Delivery Methods

| RPC Method | Scope | Description |
| :--- | :--- | :--- |
| `channels.status` | `operator.read` | Inspect live connection state, credentials, and probe status across all configured channels |
| `channels.logout` | `operator.admin` | Clear active session credentials for a channel adapter |
| `send` | `operator.write` | Dispatch a direct outbound message through a target channel and account |
| `talk.mode` / `voicewake.get` / `voicewake.set` | `operator.write` | Coordinate voice wake and talk mode across connected nodes |

## Inbound Routing & Session Isolation

Inbound channel messages enter the Gateway pipeline and map to isolated session keys governed by `session.dmScope`:

- `per-channel-peer` (recommended default): Isolates every direct message sender per channel so user contexts never bleed across platforms.
- `per-account-channel-peer`: Adds account-level isolation when running multiple bots on the same platform.
- Thread-aware channels append `:thread:<id>` or `:topic:<id>` cleanly to isolate concurrent group conversations.

## Outbound Context & Tool Headers

When external automations invoke `POST /tools/invoke`, optional HTTP headers preserve channel attribution for policy checks and delivery tools:

- `x-coreblow-message-channel`
- `x-coreblow-account-id`
- `x-coreblow-message-to`
- `x-coreblow-thread-id`

For inbound webhooks (`/hooks/agent`), configure `channel`, `to`, and `deliver: true` inside your webhook mapping rule so completed runs route directly back to your destination channel.

## Related Documentation

- [Message Pipeline](/user-guide/sessions-and-threading)
- [Session Management](/user-guide/sessions-and-threading)
- [Gateway Webhooks](/guides/automation/webhooks)
