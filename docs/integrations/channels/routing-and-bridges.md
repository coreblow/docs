---
title: "Multi-Channel Routing & Conversation Bridges"
description: "Route inbound messages across accounts cleanly with bindings[], resolve-route.ts precedence, conversation bindings, and thread links."
read_when:
  - Binding specific channels, guilds, or accounts to isolated agents
  - Understanding stateless bindings[] matching vs stateful thread bindings
---

# Multi-Channel Routing & Conversation Bridges

Route inbound messages across accounts cleanly with bindings[], resolve-route.ts precedence, conversation bindings, and thread links.

## Multi-Channel Routing

CoreBlow routes every inbound channel message deterministically to an agent ID and isolated `sessionKey` via `resolveAgentRoute` (`src/routing/resolve-route.ts`), evaluating bindings from highest specificity down to default fallback.

### Deterministic Binding Precedence (`matchedBy`)

`resolveAgentRoute` evaluates configured `bindings[]` in strict top-down priority:

1. `binding.peer`: Exact match on `{ channel, peer: { kind, id } }` (specific DM user, group chat, or channel ID).
2. `binding.peer.parent`: Matches parent channel binding when resolving forked threads cleanly (`parentPeer`).
3. `binding.guild+roles`: Discord `guildId` paired with matching `memberRoleIds`.
4. `binding.guild`: Channel `guildId` match cleanly scoped across a server.
5. `binding.team`: Slack / Microsoft Teams `teamId` match.
6. `binding.account`: Account-scoped binding (`accountId`) for multi-bot channels.
7. `binding.channel`: Platform-wide channel fallback (`channel`).
8. `default`: Routes to `resolveDefaultAgentId(cfg)` when no explicit binding matches.

### Conversation Bindings & Thread Persistence

Dynamic runtime bindings created by plugins or interactive sessions (`src/bindings/records.ts`) bind specific threads (`SessionBindingRecord`) to dedicated session keys cleanly via `createConversationBindingRecord` and `resolveConversationBindingRecord`.

## Channel Bridges & Session Bindings

CoreBlow bridges conversations from external chat networks into unified agent sessions without duplicating agent state per transport. A single agent workspace and [Cory Memory](/user-guide/memory-and-rag) graph can serve multiple messaging platforms simultaneously while isolating external senders, guilds, or threads according to deterministic routing and binding rules.

### Routing vs. Session Bindings

CoreBlow separates **stateless route matching** (`src/routing/resolve-route.ts`) from **stateful conversation bindings** (`src/bindings/records.ts` and `src/channels/thread-bindings.ts`):

| Layer | Module | Responsibility |
| --- | --- | --- |
| **Route Resolution** | `src/routing/resolve-route.ts` | Evaluates static `bindings[]` config in strict priority (`binding.peer` → `binding.peer.parent` → `binding.guild+roles` → `binding.guild` → `binding.team` → `binding.account` → `binding.channel` → `default`) |
| **Conversation Bindings** | `src/bindings/records.ts` | Manages persisted conversation-to-session records (`createConversationBindingRecord`, `resolveConversationBindingRecord`, `touchConversationBindingRecord`, `unbindConversationBindingRecord`) |
| **Thread Binding Registry** | `src/channels/thread-bindings.ts` | Maps platform thread IDs (`discord`, `matrix`, etc.) to `agent`, `session`, or `user` targets with TTL and per-channel caps |

### Cross-Channel Reply & Delivery Routing

Inbound turns preserve delivery metadata on `MsgContext` (`Surface`, `OriginatingChannel`, `OriginatingTo`, `MessageThreadId`, `AccountId`) so replies, scheduled [Cron](/guides/automation/cron-scheduled-tasks) announcements, and [TaskFlow](/guides/automation/workflows-and-taskflows) completions route back to the originating chat surface and thread unless an explicit delivery override is specified.

Operators can also target specific channels directly from CLI or agent tools:

```bash
coreblow message send --channel slack --target channel:C01234567 --message "Build passed."
coreblow message send --channel telegram --target -1001234567890 --message "Report ready."
```

### Multi-Account Bridging

Every channel extension supports named entries under `channels.<provider>.accounts.<accountId>` so one Gateway process can bridge personal, team, and automated bot identities independently:

```json5
{
  channels: {
    discord: {
      accounts: {
        support: {
          token: { source: "env", provider: "default", id: "DISCORD_SUPPORT_TOKEN" },
        },
        ops: {
          token: { source: "env", provider: "default", id: "DISCORD_OPS_TOKEN" },
        },
      },
    },
  },
  bindings: [
    { agentId: "support-agent", match: { channel: "discord", accountId: "support" } },
    { agentId: "ops-agent", match: { channel: "discord", accountId: "ops" } },
  ],
}
```

## Related Documentation

- [Channels Overview](/integrations/channels)
- [Channel Security & Pairing](/integrations/channels/security-and-pairing)
