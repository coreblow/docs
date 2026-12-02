---
title: "Slack"
description: "Connect CoreBlow to Slack workspaces via Socket Mode or HTTP events with per-channel routing"
read_when:
  - Connecting or configuring CoreBlow with Slack
  - Troubleshooting slack setup or pairing issues
---

# Slack

The `slack` channel plugin integrates CoreBlow into Slack workspaces using Bot and App tokens (`SLACK_BOT_TOKEN` + `SLACK_APP_TOKEN` for Socket Mode, or HTTP event webhooks), supporting threaded replies, reactions, user/channel resolution, and multi-workspace accounts.

## Prerequisites

1. Create a Slack App and install it to your workspace.
2. Enable **Socket Mode** (recommended for self-hosted gateways without a public ingress URL) to generate an App-Level Token (`xapp-...`) with `connections:write`.
3. Add Bot Token Scopes (`app_mentions:read`, `channels:history`, `channels:read`, `chat:write`, `im:history`, `im:read`, `im:write`, `reactions:read`, `reactions:write`, `files:read`, `files:write`) and copy the Bot User OAuth Token (`xoxb-...`).
4. Subscribe to bot events (`app_mention`, `message.im`, `message.channels`, `message.groups`).

## Quick Setup

### CLI Registration

```bash
coreblow channels add \
  --channel slack \
  --bot-token "$SLACK_BOT_TOKEN" \
  --app-token "$SLACK_APP_TOKEN"
coreblow channels status --probe
```

### Configuration (`coreblow.json`)

```json5
{
  channels: {
    slack: {
      enabled: true,
      botToken: { source: "env", provider: "default", id: "SLACK_BOT_TOKEN" },
      appToken: { source: "env", provider: "default", id: "SLACK_APP_TOKEN" },
      dmPolicy: "pairing",
    },
  },
}
```

For webhook-based Slack deployments instead of Socket Mode, configure `--webhook-path` / `webhookPath` behind an HTTPS reverse proxy and route traffic into the Gateway HTTP listener.

## Pairing & Workspace Routing

- Approve unknown DM senders interactively via Pairing Guard:

```bash
coreblow pairing list --channel slack
coreblow pairing approve slack ABCD2345
```

- Route specific Slack workspaces (`teamId`), channels (`peer`), or named accounts (`accounts.<id>`) to dedicated agents via [Multi-Channel Routing](/integrations/channels/routing-and-bridges).
- Slack turns automatically preserve thread timestamps (`thread_ts` mapped onto `MessageThreadId`) so responses stay inside the originating thread.

## Failure & Recovery

| Symptom | Root Cause | Recovery Action |
| --- | --- | --- |
| Socket Mode fails to connect | Missing or swapped `appToken` (`xapp-`) vs `botToken` (`xoxb-`) | Verify both tokens under `channels.slack` (`SecretRef`) and probe |
| App stays silent in public channel | Bot not invited or mention gating enabled | Invite `@bot` to the channel (`coreblow channels status --probe`) |

## Related Pages

- [Channels Overview](/integrations/channels) — Channel setup and diagnostics
- [Channel Security](/integrations/channels/security-and-pairing) — DM pairing and command gating
- [Webhook Patterns](/integrations/channels/threading-and-webhooks) — Webhook ingress options
