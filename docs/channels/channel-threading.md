---
title: Channel Threading & Thread Bindings
description: Automatic thread-bound sessions, idle/max-age timeouts, subagent/ACP spawning, and per-platform thread placement
---

# Channel Threading & Thread Bindings

CoreBlow supports dedicated agent and subagent conversations inside native messaging threads (`threadBindings`) so multi-user channels can keep parallel work organized without polluting the top-level room.

## Thread Binding Capabilities (`src/channels/thread-bindings-policy.ts`)

Not every chat transport supports creating native threads on demand:

| Channel Capability | Supported Channels / Behavior | Source Policy Function |
| --- | --- | --- |
| **Automatic thread creation on subagent/ACP spawn** | `"discord"`, `"matrix"` | `supportsAutomaticThreadBindingSpawn(channel)` |
| **Native thread context required for `/thread here`** | All channels **except** `"telegram"` and `"feishu"` (which bind topic/thread contexts in place) | `requiresNativeThreadContextForThreadHere(channel)` |
| **Placement resolution** | Returns `"current"` inside an existing thread (or Telegram/Feishu topic), `"child"` otherwise | `resolveThreadBindingPlacementForCurrentContext` |

## Binding Lifecycle & Policy Defaults

Both `ThreadBindingRegistry` (`src/channels/thread-bindings.ts`) and session/channel config (`src/channels/thread-bindings-policy.ts`) govern how long bindings stay active:

| Setting | Default | Description |
| --- | --- | --- |
| `idleHours` | `24` hours | Unbinds an inactive thread after 24 hours with no turns (`DEFAULT_THREAD_BINDING_IDLE_HOURS = 24`) |
| `maxAgeHours` | `0` (unlimited) | Optional hard ceiling on thread lifetime (`DEFAULT_THREAD_BINDING_MAX_AGE_HOURS = 0`) |
| `maxBindingsPerChannel` | `100` | Evicts the oldest binding when a channel exceeds 100 active bindings |
| `spawnSubagentSessions` / `spawnAcpSessions` | Channel / session configurable | Permits `sessions_spawn` or ACP runs to attach directly to a dedicated thread |

## Configuration Example

Thread binding behavior can be set globally under `session.threadBindings` and overridden per channel or per account:

```json5
{
  session: {
    threadBindings: {
      enabled: true,
      idleHours: 24,
      maxAgeHours: 0,
    },
  },
  channels: {
    discord: {
      threadBindings: {
        enabled: true,
        spawnSubagentSessions: true,
        spawnAcpSessions: false,
      },
    },
  },
}
```

## Implicit Thread Mentions

When `requireMention: true` is active in a group or forum, `src/channels/mention-gating.ts` supports `"bot_thread_participant"` and `"reply_to_bot"` implicit mention kinds so follow-up turns inside a bound thread continue smoothly without forcing users to `@mention` the bot on every message.

## Related Pages

- [Channel Bridges & Session Bindings](/channels/channel-bridges) — Conversation binding storage (`src/bindings/records.ts`)
- [Multi-Channel Routing](/channels/multi-channel-routing) — How `parentPeer` inherits parent channel bindings
- [Discord](/channels/discord) & [Matrix](/channels/matrix) — Thread-capable platform guides
