---
title: Bot Framework
description: Shared runtime primitives for channel bots, slash-command gating, stream previews, and bot health inspection
---

# Bot Framework

CoreBlow channel plugins share a common set of runtime primitives under `src/channels/` so every platform adapter behaves consistently for command authorization, mention gating, typing indicators, draft-stream previews, and status inspection.

## Core Runtime Primitives

| Primitive | Source Module | Purpose |
| --- | --- | --- |
| **Adapter Contracts** | `src/channels/adapter.ts` | Standard lifecycle and outbound send contract implemented by built-in and workspace channel adapters |
| **Command Gating** | `src/channels/command-gating.ts` | Evaluates `CommandAuthorizer[]` via `resolveControlCommandGate` and `resolveDualTextControlCommandGate` |
| **Mention Gating** | `src/channels/mention-gating.ts` | Enforces `requireMention` in groups while recognizing explicit mentions and `reply_to_bot` / `quoted_bot` / `bot_thread_participant` implicit mentions |
| **Inbound Debouncer** | `src/channels/inbound-debounce-policy.ts` | Coalesces rapid consecutive text turns via `createChannelInboundDebouncer` while bypassing control commands and media turns |
| **Draft Stream Loop** | `src/channels/draft-stream-loop.ts` | Throttles progressive message-edit previews (`throttleMs`, `update`, `flush`, `waitForInFlight`) |
| **Status Reactions** | `src/channels/status-reactions.ts` | Unified lifecycle emoji state machine (`queued`, `thinking`, `tool`, `coding`, `web`, `compacting`, `stallSoft`, `stallHard`, `done`, `error`) |
| **Typing Lifecycle** | `src/channels/typing-lifecycle.ts` | Coordinates keepalive typing indicators and automatic cleanup when a turn completes or aborts |

## Bot Channel Health & Loop Protection

The CLI exposes unified bot status across the primary messaging transports via `coreblow bots status` (backed by `src/cli/bots-cli.ts`) and across all configured plugins via `coreblow channels status`:

```bash
coreblow channels list
coreblow channels status --probe
coreblow channels logs --channel telegram --lines 100
```

`getBotChannelsStatus` inspects `telegram`, `discord`, `slack`, `whatsapp`, `signal`, and `webchat` configs, checks whether credentials (`token`, `botToken`, `apiKey`, `appToken`, or `accounts`) are present, verifies `loopProtection` (`active` whenever a channel is enabled so bot-to-bot echo loops are suppressed), and queries the Gateway `/api/status` endpoint on `COREBLOW_PORT` (default `18789`) when running.

## Control Command Authorization

When a user issues a text command (such as `/status`, `/model`, `/new`, or `/compact`) in a channel where `allowTextCommands` is active, `resolveControlCommandGate` checks configured authorizers (primary owner/allowlist and secondary room/channel authorizers):

- **`useAccessGroups: true`** — requires at least one configured authorizer to permit the sender.
- **`modeWhenAccessGroupsOff`** — supports `"allow"`, `"deny"`, or `"configured"` (permits all senders only when no authorizers are configured; otherwise requires a matching configured authorizer).

## Progressive Draft Streaming

Platforms that support editing in-flight messages (such as Telegram, Discord, Slack, and Matrix) wrap outbound partial tokens in `createDraftStreamLoop`:

- Calls `sendOrEditStreamMessage(text)` at most once per `throttleMs` window.
- Serializes overlapping network requests with `inFlightPromise` and retries failed flushes without dropping buffered text.
- Flushes any remaining pending text on turn completion via `flush()`.

## Related Pages

- [Channels Overview](/channels) — Complete table of bundled messaging plugins
- [Channel Abstraction](/user-guide/channels-overview) — Multi-adapter contract and normalization model
- [Multi-Channel Routing](/channels/multi-channel-routing) — Deterministic binding resolution (`resolveAgentRoute`)
- [Channel Security](/channels/channel-security) — DM pairing guard and `ChannelSecurityGuard`
