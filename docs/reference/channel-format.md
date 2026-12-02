---
title: Channel Configuration & Meta Format
description: Canonical structure of channels.<provider> config blocks, ChannelMeta registry entries, and multi-account envelopes
---

# Channel Configuration & Meta Format

Every messaging channel in CoreBlow exposes standardized metadata (`ChannelMeta` in `src/channels/chat-meta.ts` and `src/channels/plugins/types.ts`) alongside a unified configuration layout under `channels.<provider>`.

## Common `channels.<provider>` Configuration Fields

While individual extensions add transport fields (such as `botToken`, `appToken`, `signalNumber`, or `homeserver`), all channels share standard policy and account keys:

| Key | Type | Description |
| --- | --- | --- |
| `enabled` | `boolean` | Enables or disables the channel without removing credentials |
| `dmPolicy` | `"pairing" \| "allowlist" \| "open" \| "disabled"` | Direct message admission policy (default `"pairing"`) |
| `groupPolicy` | `"allowlist" \| "open" \| "disabled"` | Group/channel room admission policy |
| `allowFrom` | `Array<string \| number>` | Explicit static sender allowlist merged with approved pairing IDs |
| `requireMention` | `boolean` | Requires explicit mention or allowed implicit mention in groups |
| `ackReactionScope` | `"all" \| "direct" \| "group-all" \| "group-mentions" \| "off" \| "none"` | Controls automatic message ack reactions |
| `threadBindings` | `{ enabled?, idleHours?, maxAgeHours?, spawnSubagentSessions?, spawnAcpSessions? }` | Per-channel thread-binding overrides |
| `defaultAccount` | `string` | Default named account ID when multiple accounts are defined |
| `accounts` | `Record<string, AccountConfig>` | Per-account credentials and policy overrides keyed by `accountId` |

## Canonical Channel Metadata (`ChannelMeta`)

`CHAT_CHANNEL_META` (`src/channels/chat-meta.ts`) standardizes how onboarding wizards, Web UI pickers, and CLI help describe each channel:

```ts
export type ChannelMeta = {
  id: string;
  label: string;
  selectionLabel?: string;
  detailLabel?: string;
  docsPath: string;
  docsLabel?: string;
  blurb?: string;
  systemImage?: string;
};
```

## Channel Routing Target Format (`bindings[].match`)

`ResolveAgentRouteInput` (`src/routing/resolve-route.ts`) matches inbound events using:

```json5
{
  agentId: "work",
  match: {
    channel: "discord",
    accountId: "default",
    guildId: "123456789012345678",
    memberRoleIds: ["987654321098765432"],
    peer: { kind: "channel", id: "112233445566778899" },
  },
}
```

## Related Pages

- [Channel Abstraction](/user-guide/channels-overview) — Multi-adapter contract and envelope flow
- [Multi-Channel Routing](/channels/multi-channel-routing) — Strict binding match precedence (`matchedBy`)
- [Channels Overview](/channels) — Directory of all bundled channel plugins
