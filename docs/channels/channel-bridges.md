---
title: Channel Bridges & Session Bindings
description: Cross-channel conversation routing, multi-account bindings, and stateful thread-to-session links
---

# Channel Bridges & Session Bindings

CoreBlow bridges conversations from external chat networks into unified agent sessions without duplicating agent state per transport. A single agent workspace and [Cory Memory](/user-guide/memory-and-rag) graph can serve multiple messaging platforms simultaneously while isolating external senders, guilds, or threads according to deterministic routing and binding rules.

## Routing vs. Session Bindings

CoreBlow separates **stateless route matching** (`src/routing/resolve-route.ts`) from **stateful conversation bindings** (`src/bindings/records.ts` and `src/channels/thread-bindings.ts`):

| Layer | Module | Responsibility |
| --- | --- | --- |
| **Route Resolution** | `src/routing/resolve-route.ts` | Evaluates static `bindings[]` config in strict priority (`binding.peer` → `binding.peer.parent` → `binding.guild+roles` → `binding.guild` → `binding.team` → `binding.account` → `binding.channel` → `default`) |
| **Conversation Bindings** | `src/bindings/records.ts` | Manages persisted conversation-to-session records (`createConversationBindingRecord`, `resolveConversationBindingRecord`, `touchConversationBindingRecord`, `unbindConversationBindingRecord`) |
| **Thread Binding Registry** | `src/channels/thread-bindings.ts` | Maps platform thread IDs (`discord`, `matrix`, etc.) to `agent`, `session`, or `user` targets with TTL and per-channel caps |

## Cross-Channel Reply & Delivery Routing

Inbound turns preserve delivery metadata on `MsgContext` (`Surface`, `OriginatingChannel`, `OriginatingTo`, `MessageThreadId`, `AccountId`) so replies, scheduled [Cron](/guides/automation/cron-scheduled-tasks) announcements, and [TaskFlow](/guides/automation/workflows-and-taskflows) completions route back to the originating chat surface and thread unless an explicit delivery override is specified.

Operators can also target specific channels directly from CLI or agent tools:

```bash
coreblow message send --channel slack --target channel:C01234567 --message "Build passed."
coreblow message send --channel telegram --target -1001234567890 --message "Report ready."
```

## Multi-Account Bridging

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

## Related Pages

- [Multi-Channel Routing](/channels/multi-channel-routing) — Binding match precedence and peer resolution
- [Channel Threading](/channels/channel-threading) — Automatic subagent and ACP thread spawning policies
- [Multi-Channel Workflows](/user-guide/channels-overview) — Running multiple messaging surfaces against one Gateway
