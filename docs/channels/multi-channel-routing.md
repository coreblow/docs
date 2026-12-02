---
title: Multi-Channel Routing
description: Deterministic binding precedence in src/routing/resolve-route.ts (peer, parent, guild+roles, guild, team, account, channel, default).
---

# Multi-Channel Routing (`resolve-route.ts`)

CoreBlow routes every inbound channel message deterministically to an agent ID and isolated `sessionKey` via `resolveAgentRoute` (`src/routing/resolve-route.ts`), evaluating bindings from highest specificity down to default fallback.

## Deterministic Binding Precedence (`matchedBy`)

`resolveAgentRoute` evaluates configured `bindings[]` in strict top-down priority:

1. `binding.peer`: Exact match on `{ channel, peer: { kind, id } }` (specific DM user, group chat, or channel ID).
2. `binding.peer.parent`: Matches parent channel binding when resolving forked threads cleanly (`parentPeer`).
3. `binding.guild+roles`: Discord `guildId` paired with matching `memberRoleIds`.
4. `binding.guild`: Channel `guildId` match cleanly scoped across a server.
5. `binding.team`: Slack / Microsoft Teams `teamId` match.
6. `binding.account`: Account-scoped binding (`accountId`) for multi-bot channels.
7. `binding.channel`: Platform-wide channel fallback (`channel`).
8. `default`: Routes to `resolveDefaultAgentId(cfg)` when no explicit binding matches.

## Conversation Bindings & Thread Persistence

Dynamic runtime bindings created by plugins or interactive sessions (`src/bindings/records.ts`) bind specific threads (`SessionBindingRecord`) to dedicated session keys cleanly via `createConversationBindingRecord` and `resolveConversationBindingRecord`.

## Related Documentation

- [Session Management](/user-guide/sessions-and-threading)
- [Tutorial: Multi-Channel Agents](/user-guide/channels-overview)
- [Channel Abstraction Design](/user-guide/channels-overview)
