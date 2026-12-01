---
title: "Tutorial: Your First Channel"
description: Connect your first messaging channel to CoreBlow, approve your initial DM pairing code cleanly, and verify replies end-to-end.
---

# Tutorial: Your First Channel

Connect a chat platform (such as Telegram, Discord, Slack, or WhatsApp) to your running CoreBlow Gateway in three quick steps.

## 1. Configure Credentials With `coreblow channels add`

Run the interactive channel wizard or add credentials safely under `~/.coreblow/coreblow.json` using `${ENV_VAR}` placeholders:

```bash
# Guided setup for supported channels
coreblow channels add
```

## 2. Start Gateway & Verify Probe Health

```bash
coreblow gateway status
coreblow channels status --probe
```

Confirm your target channel reports configured and online (or scan QR cleanly via `coreblow channels login --channel whatsapp` for WhatsApp Web).

## 3. Approve Your First DM Pairing Request

Send `hello` to your bot from your personal account. By default, CoreBlow responds with an 8-character Pairing Guard code rather than allowing arbitrary strangers access:

```bash
coreblow pairing list
coreblow pairing approve <channel> <8-CHAR-CODE>
```

Send another message — your agent now replies cleanly inside its isolated `per-channel-peer` session!

## Related Documentation

- [Channels Overview](/channels/index)
- [Tutorial: Multi-Channel Agents](/start/multi-channel)
- [Channel Security & Pairing Guard](/channels/channel-security)
