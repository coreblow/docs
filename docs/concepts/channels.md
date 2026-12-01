---
title: Channels Concept
description: Inbound Trust Zone framing, per-channel-peer DM isolation, Pairing Guard allowlists, mention/command gating, and outbound channel delivery in CoreBlow.
---

# Channels Concept

Every CoreBlow messaging integration translates platform-specific events (Discord gateways, Slack Socket Mode, Telegram polling/webhooks, WhatsApp Web sessions, Signal CLI, Matrix sync) into normalized agent turns cleanly separated from local files and privileged controls.

## Trust Zone & Session Isolation (`dmScope`)

- **Default `dmScope: "per-channel-peer"`**: Direct messages isolate each sender cleanly per channel so external peers never share memory, transcripts, or secrets (`per-account-channel-peer` further isolates multiple bot accounts on the same platform).
- **Group & Channel Gating (`mention-gating.ts` / `command-gating.ts`)**: Public rooms remain passive until mentioned (`@bot` or reply) or explicitly allowlisted; untrusted group senders run inside Zone `0` boundaries without mutating private Cory `USER.md` / `MEMORY.md`.

## Pairing Guard (`src/pairing/pairing-store.ts`)

When DM policy defaults to `"pairing"`, unknown senders receive a deterministic **8-character code** (`ABCDEFGHJKLMNPQRSTUVWXYZ23456789`, `1`-hour TTL, capped at `3` concurrent pending requests per channel) that an operator must explicitly approve via `coreblow pairing approve <channel> <code>` before agent turns execute.

## Related Documentation

- [Channels Overview](/channels/index)
- [Multi-Channel Routing](/channels/multi-channel-routing)
- [Channel Debugging](/debug/channel-debug)
