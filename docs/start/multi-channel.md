---
title: "Tutorial: Multi-Channel Agents"
description: Isolate DMs with per-channel-peer dmScope, bind specialized agents to channels or accounts, and maintain thread isolation in CoreBlow.
---

# Tutorial: Multi-Channel Agents

Run multiple messaging channels (for example Slack for engineering, Telegram for mobile alerts, and Discord for community triage) cleanly from one CoreBlow Gateway using deterministic bindings and scoped isolation.

## 1. Verify `per-channel-peer` DM Isolation

Keep `session.dmScope: "per-channel-peer"` (or `"per-account-channel-peer"` for multi-bot configs) active inside `~/.coreblow/coreblow.json` so senders on Slack and Telegram stay strictly partitioned:

```json5
{
  session: {
    dmScope: "per-channel-peer"
  }
}
```

## 2. Bind Specific Channels or Guilds to Dedicated Agents

Route work channels to dedicated workspace agents (`coding`, `support`, `ops`) via `bindings`:

```json5
{
  bindings: [
    { agentId: "ops", match: { channel: "slack" } },
    { agentId: "support", match: { channel: "discord", guildId: "1234567890" } }
  ]
}
```

## 3. Verify Live Channel Health

Run `coreblow channels status --probe` and `coreblow bots` to confirm every connected channel shows online with loop protection active.

## Related Documentation

- [Multi-Channel Routing](/channels/multi-channel-routing)
- [Session Management](/concepts/sessions)
- [Bot Framework & CLI](/channels/bot-framework)
