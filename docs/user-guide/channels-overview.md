---
title: Messaging Channels, DM Isolation, and Pairing Guard
description: How CoreBlow connects messaging platforms safely — dmScope per-channel-peer isolation, Pairing Guard 8-char codes, Zone 0 group containment, and outbound delivery rules.
read_when:
  - Connecting Discord, Slack, Telegram, WhatsApp Web, Signal, Matrix, or Teams
  - Configuring DM pairing allowlists and group mention gating
  - Understanding Trust Zone isolation between external chats and private Cory memory
---

# Messaging Channels, DM Isolation, and Pairing Guard

CoreBlow connects local and self-hosted agents to everyday messaging platforms while keeping untrusted external senders strictly separated from your private host files, credentials, and long-term memory.

## Default DM Isolation (`dmScope: "per-channel-peer"`)

Inbound channel adapters (Telegram, Discord, Slack, WhatsApp Web, Signal, Matrix, Microsoft Teams, BlueBubbles, Zalo, and extension channels) normalize platform events into scoped session keys:

- **`per-channel-peer` (default)**: Every external sender on each channel receives a separate session transcript (`agent:<agentId>:<channel>:dm:<peerId>`), preventing cross-user context leakage.
- **`per-account-channel-peer`**: Adds bot-account isolation when a single Gateway hosts multiple bots or phone numbers on the same network.

## Pairing Guard (`src/pairing/pairing-store.ts`)

When a channel's DM policy defaults to `"pairing"`, unknown senders cannot execute agent turns until approved by an operator:

1. The unknown sender receives a deterministic **8-character code** using the unambiguous charset `ABCDEFGHJKLMNPQRSTUVWXYZ23456789`.
2. Pending pairing requests expire cleanly after **`1` hour** and are capped at **`3` concurrent pending requests per channel**.
3. An operator inspects and approves requests directly on the host:

```bash
coreblow pairing list telegram
coreblow pairing approve telegram ABCD2345
```

Paired sender allowlists persist locally under `~/.coreblow/credentials/` rather than inside agent workspaces.

## Group Mention & Command Gating + Zone 0 Framing

- **Mention & Command Gating (`mention-gating.ts` / `command-gating.ts`)**: Shared channels stay silent until explicitly mentioned (`@bot`, reply thread, or configured trigger prefix), and privileged slash/tool commands honor per-sender authorization rules.
- **Trust Zone 0 Boundaries**: External room participants and webhook/Gmail inputs (`externalContentSource`) execute with untrusted-content wrappers and cannot silently overwrite operator-owned `MEMORY.md`, `USER.md`, or `SKILL_LOCKED` automations.
- **Streaming Delivery Discipline**: External messaging surfaces receive clean finalized replies rather than partial streaming tokens (`AGENTS.md` / adapter chunk coalescing) unless native stream-edit drafts are explicitly supported by the channel adapter.

## Related Documentation

- [Channels Directory](/integrations/channels)
- [Multi-Channel Routing](/integrations/channels/routing-and-bridges)
- [Pairing CLI Reference](/cli/pairing)
- [Web Control UI Channels Tab](/user-guide/web-control-ui)
