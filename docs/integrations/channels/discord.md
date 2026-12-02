---
title: "Discord"
description: "Connect CoreBlow to Discord servers, DMs, slash commands, and automatic subagent threads"
read_when:
  - Connecting or configuring CoreBlow with Discord
  - Troubleshooting discord setup or pairing issues
---

# Discord

The `discord` channel plugin connects CoreBlow to Discord bots via WebSocket Gateway and REST, supporting direct messages with [DM Pairing Guard](/integrations/channels/security-and-pairing), guild/role-scoped routing, message reactions, interactive approvals, and automatic thread creation.

## Prerequisites

1. Create an application and bot in the Discord Developer Portal.
2. Enable **Message Content Intent** (and **Server Members Intent** if filtering by role IDs).
3. Invite the bot with `bot` and `applications.commands` scopes and permissions to read messages, send messages, manage threads (if using `threadBindings`), and add reactions.

## Quick Setup

### Environment Variable or CLI

Set `DISCORD_BOT_TOKEN` or register the account via CLI:

```bash
coreblow channels add --channel discord --token "$DISCORD_BOT_TOKEN"
coreblow channels status --probe
```

### Configuration (`coreblow.json`)

```json5
{
  channels: {
    discord: {
      enabled: true,
      token: { source: "env", provider: "default", id: "DISCORD_BOT_TOKEN" },
      dmPolicy: "pairing",
      groupPolicy: "allowlist",
      threadBindings: {
        enabled: true,
        spawnSubagentSessions: true,
      },
    },
  },
}
```

## Pairing & Access Control

- Unknown DM senders receive an 8-character pairing code under `dmPolicy: "pairing"`. Approve senders with:

```bash
coreblow pairing list --channel discord
coreblow pairing approve discord ABCD2345
```

- In guilds, mention gating (`requireMention: true`) keeps the bot quiet unless `@mentioned`, replied to, or conversing inside a bound thread.
- Use `bindings[]` (`guildId`, `memberRoleIds`, `peer`, `accountId`) in `coreblow.json` to map specific Discord servers or roles to dedicated agents.

## Thread Bindings & Reactions

Discord is one of the primary transports supporting automatic thread spawning (`supportsAutomaticThreadBindingSpawn("discord") === true`). Enabling `channels.discord.threadBindings.enabled` binds spawned subagent runs and ACP sessions into dedicated Discord threads with configurable `idleHours` (default `24`) and `maxAgeHours`.

Lifecycle [Status Reactions](/integrations/channels/media-and-reactions) automatically update and swap emoji indicators on incoming Discord messages as turns progress through queued, thinking, tool execution, coding, and completion states.

## Failure & Recovery

| Symptom | Root Cause | Recovery Action |
| --- | --- | --- |
| Bot connects online but ignores DM/guild text | Missing Message Content Intent in Discord Developer Portal | Enable privileged Message Content Intent and run `coreblow channels status --probe` |
| Replies stop at guild channel boundary | Channel lacks role permission or binding | Check `bindings[]` routes and channel Send Messages permissions |

## Related Pages

- [Channel Threading](/integrations/channels/threading-and-webhooks) — Thread binding lifecycle and spawn controls
- [Multi-Channel Routing](/integrations/channels/routing-and-bridges) — Binding `guildId` and `memberRoleIds`
- [Channel Security](/integrations/channels/security-and-pairing) — Pairing codes and allowlist management
