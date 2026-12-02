---
title: "ADR-003: Channel Adapter & Normalized MsgContext"
description: "Architectural Decision Record for normalizing 24 messaging transports into MsgContext with uniform pairing and gating"
read_when:
  - Reviewing architectural rationale for ADR-003: Channel Adapter & Normalized MsgContext
---

# ADR-003: Channel Adapter & Normalized MsgContext

## Status
Accepted

## Context
Messaging networks (Discord, Slack, Telegram, WhatsApp, Signal, Matrix, Teams, iMessage/BlueBubbles, IRC, Feishu, LINE, Nostr, and others) expose wildly inconsistent webhooks, WebSockets, media sizes, and thread concepts.

## Decision
Isolate every transport behind a channel plugin interface that normalizes inbound events into `MsgContext` (`src/auto-reply/templating.ts`), applies centralized mention gating (`src/channels/mention-gating.ts`), command gating (`src/channels/command-gating.ts`), DM Pairing Guard (`src/pairing/pairing-store.ts`), and routes replies back via `OriginatingChannel` / `OriginatingTo`.

## Consequences

### Positive
- Consistent DM pairing security, routing precedence (`resolveAgentRoute`), and status reactions across every transport.
- Adding a new channel never requires modifying core agent or memory execution.

### Negative
- Platform-unique UX widgets (modals, flex cards, forum topics) require explicit adapter capability flags.
