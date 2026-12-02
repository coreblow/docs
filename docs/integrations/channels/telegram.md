---
title: "Telegram"
description: "Connect CoreBlow to Telegram bots via long polling or webhooks with DM pairing and forum topics"
read_when:
  - Connecting or configuring CoreBlow with Telegram
  - Troubleshooting telegram setup or pairing issues
---

# Telegram

The `telegram` channel plugin connects CoreBlow to Telegram bots using `@BotFather` credentials (`TELEGRAM_BOT_TOKEN`, `botToken`, or `tokenFile`), supporting 1:1 DMs, supergroup forum topics, inline replies, progressive draft streaming, media attachments, and custom webhooks.

## Prerequisites

1. Message `@BotFather` on Telegram and run `/newbot` to obtain your bot token.
2. Optionally adjust `/setprivacy` if the bot needs visibility into non-command messages inside group chats.

## Quick Setup

### CLI Registration

```bash
coreblow channels add --channel telegram --token "$TELEGRAM_BOT_TOKEN"
coreblow channels status --probe
```

### Configuration (`coreblow.json`)

```json5
{
  channels: {
    telegram: {
      enabled: true,
      botToken: { source: "env", provider: "default", id: "TELEGRAM_BOT_TOKEN" },
      dmPolicy: "pairing",
      groupPolicy: "allowlist",
    },
  },
}
```

You can also store the token in a dedicated file (`tokenFile`) or define multiple bot identities under `channels.telegram.accounts.<accountId>`.

## DM Pairing & Forum Topics

- By default (`dmPolicy: "pairing"`), first-time DM users receive an 8-character code before the agent executes any turn:

```bash
coreblow pairing list --channel telegram
coreblow pairing approve telegram ABCD2345
```

- In Telegram supergroups with **Topics** enabled, CoreBlow preserves the forum topic ID on `MessageThreadId` and permits `/thread here` in-place (`requiresNativeThreadContextForThreadHere("telegram") === false`).

## Long Polling vs. Webhooks

- **Long polling** (default): requires no inbound firewall ports and starts automatically with the Gateway.
- **Webhooks**: supply `--webhook-url` and `--webhook-path` (with `webhookSecret` recommended) when running behind an HTTPS domain.

## Failure & Recovery

| Symptom | Root Cause | Recovery Action |
| --- | --- | --- |
| Unknown DM receives 8-char code | Default `dmPolicy: "pairing"` requires operator approval | Run `coreblow pairing approve telegram <code>` |
| Group replies missing outside `@bot` mentions | Telegram group privacy mode active | Disable via `/setprivacy` in `@BotFather` or configure mention rules |
| Duplicate bot updates / `409 Conflict` | Two Gateway processes polling same bot token | Keep one active poller per token; check `coreblow channels status --probe` |

## Related Pages

- [Channel Security](/integrations/channels/security-and-pairing) — Pairing store & allowlists
- [Channel Media Handling](/integrations/channels/media-and-reactions) — Image, voice, video, and PDF bounds
- [Channel Threading](/integrations/channels/threading-and-webhooks) — Topic and thread binding semantics
