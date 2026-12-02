---
title: "Channel Threading, Bot Framework & Webhooks"
description: "Platform thread isolation, shared Bot Framework primitives (mention gating, inbound debouncing, draft-stream loop), and inbound webhooks."
read_when:
  - Mapping Discord/Slack/Matrix threads to isolated sessions
  - Using mention gating, inbound debouncing, and channel webhooks
---

# Channel Threading, Bot Framework & Webhooks

Platform thread isolation, shared Bot Framework primitives (mention gating, inbound debouncing, draft-stream loop), and inbound webhooks.

## Channel Threading & Thread Bindings

CoreBlow supports dedicated agent and subagent conversations inside native messaging threads (`threadBindings`) so multi-user channels can keep parallel work organized without polluting the top-level room.

### Thread Binding Capabilities (`src/channels/thread-bindings-policy.ts`)

Not every chat transport supports creating native threads on demand:

| Channel Capability | Supported Channels / Behavior | Source Policy Function |
| --- | --- | --- |
| **Automatic thread creation on subagent/ACP spawn** | `"discord"`, `"matrix"` | `supportsAutomaticThreadBindingSpawn(channel)` |
| **Native thread context required for `/thread here`** | All channels **except** `"telegram"` and `"feishu"` (which bind topic/thread contexts in place) | `requiresNativeThreadContextForThreadHere(channel)` |
| **Placement resolution** | Returns `"current"` inside an existing thread (or Telegram/Feishu topic), `"child"` otherwise | `resolveThreadBindingPlacementForCurrentContext` |

### Binding Lifecycle & Policy Defaults

Both `ThreadBindingRegistry` (`src/channels/thread-bindings.ts`) and session/channel config (`src/channels/thread-bindings-policy.ts`) govern how long bindings stay active:

| Setting | Default | Description |
| --- | --- | --- |
| `idleHours` | `24` hours | Unbinds an inactive thread after 24 hours with no turns (`DEFAULT_THREAD_BINDING_IDLE_HOURS = 24`) |
| `maxAgeHours` | `0` (unlimited) | Optional hard ceiling on thread lifetime (`DEFAULT_THREAD_BINDING_MAX_AGE_HOURS = 0`) |
| `maxBindingsPerChannel` | `100` | Evicts the oldest binding when a channel exceeds 100 active bindings |
| `spawnSubagentSessions` / `spawnAcpSessions` | Channel / session configurable | Permits `sessions_spawn` or ACP runs to attach directly to a dedicated thread |

### Configuration Example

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

### Implicit Thread Mentions

When `requireMention: true` is active in a group or forum, `src/channels/mention-gating.ts` supports `"bot_thread_participant"` and `"reply_to_bot"` implicit mention kinds so follow-up turns inside a bound thread continue smoothly without forcing users to `@mention` the bot on every message.

## Bot Framework

CoreBlow channel plugins share a common set of runtime primitives under `src/channels/` so every platform adapter behaves consistently for command authorization, mention gating, typing indicators, draft-stream previews, and status inspection.

### Core Runtime Primitives

| Primitive | Source Module | Purpose |
| --- | --- | --- |
| **Adapter Contracts** | `src/channels/adapter.ts` | Standard lifecycle and outbound send contract implemented by built-in and workspace channel adapters |
| **Command Gating** | `src/channels/command-gating.ts` | Evaluates `CommandAuthorizer[]` via `resolveControlCommandGate` and `resolveDualTextControlCommandGate` |
| **Mention Gating** | `src/channels/mention-gating.ts` | Enforces `requireMention` in groups while recognizing explicit mentions and `reply_to_bot` / `quoted_bot` / `bot_thread_participant` implicit mentions |
| **Inbound Debouncer** | `src/channels/inbound-debounce-policy.ts` | Coalesces rapid consecutive text turns via `createChannelInboundDebouncer` while bypassing control commands and media turns |
| **Draft Stream Loop** | `src/channels/draft-stream-loop.ts` | Throttles progressive message-edit previews (`throttleMs`, `update`, `flush`, `waitForInFlight`) |
| **Status Reactions** | `src/channels/status-reactions.ts` | Unified lifecycle emoji state machine (`queued`, `thinking`, `tool`, `coding`, `web`, `compacting`, `stallSoft`, `stallHard`, `done`, `error`) |
| **Typing Lifecycle** | `src/channels/typing-lifecycle.ts` | Coordinates keepalive typing indicators and automatic cleanup when a turn completes or aborts |

### Bot Channel Health & Loop Protection

The CLI exposes unified bot status across the primary messaging transports via `coreblow bots status` (backed by `src/cli/bots-cli.ts`) and across all configured plugins via `coreblow channels status`:

```bash
coreblow channels list
coreblow channels status --probe
coreblow channels logs --channel telegram --lines 100
```

`getBotChannelsStatus` inspects `telegram`, `discord`, `slack`, `whatsapp`, `signal`, and `webchat` configs, checks whether credentials (`token`, `botToken`, `apiKey`, `appToken`, or `accounts`) are present, verifies `loopProtection` (`active` whenever a channel is enabled so bot-to-bot echo loops are suppressed), and queries the Gateway `/api/status` endpoint on `COREBLOW_PORT` (default `18789`) when running.

### Control Command Authorization

When a user issues a text command (such as `/status`, `/model`, `/new`, or `/compact`) in a channel where `allowTextCommands` is active, `resolveControlCommandGate` checks configured authorizers (primary owner/allowlist and secondary room/channel authorizers):

- **`useAccessGroups: true`** — requires at least one configured authorizer to permit the sender.
- **`modeWhenAccessGroupsOff`** — supports `"allow"`, `"deny"`, or `"configured"` (permits all senders only when no authorizers are configured; otherwise requires a matching configured authorizer).

### Progressive Draft Streaming

Platforms that support editing in-flight messages (such as Telegram, Discord, Slack, and Matrix) wrap outbound partial tokens in `createDraftStreamLoop`:

- Calls `sendOrEditStreamMessage(text)` at most once per `throttleMs` window.
- Serializes overlapping network requests with `inFlightPromise` and retries failed flushes without dropping buffered text.
- Flushes any remaining pending text on turn completion via `flush()`.

## Webhook Patterns for Channels & Integrations

CoreBlow supports three complementary webhook integration patterns depending on whether you are connecting a custom messaging bridge, triggering stateful [TaskFlows](/guides/automation/workflows-and-taskflows), or streaming Gmail push notifications.

### 1. TaskFlow Webhooks Plugin (`extensions/webhooks`)

The bundled `webhooks` plugin (`extensions/webhooks/index.ts`) activates on Gateway startup and exposes exact-match authenticated HTTP routes (`auth: "plugin"`) bound directly to persistent CoreBlow `sessionKey` TaskFlows:

```json5
{
  plugins: {
    entries: {
      webhooks: {
        enabled: true,
        routes: {
          "github-ci": {
            path: "/webhooks/github-ci",
            sessionKey: "agent:main:main",
            secret: { source: "env", provider: "default", id: "GITHUB_WEBHOOK_SECRET" },
            controllerId: "ci-triage",
          },
        },
      },
    },
  },
}
```

Incoming requests are verified against `secret` (SecretRef supported) and dispatched into the bound `managedFlows` session controller (`route.controllerId`).

### 2. Generic Webhook Adapter (`src/channels/webhook-adapter.ts`)

For custom internal chat tools or notification bridges that cannot speak native bot APIs, `WebhookAdapter` normalizes HTTP POST bodies into `WebhookInboundMessage` (`id`, `senderId`, `senderName`, `channelId`, `text`, `timestamp`, `metadata`) and dispatches replies to `outboundUrl`:

- **HMAC Signature Verification** — Validates incoming payloads when `secret` and `signatureHeader` are configured, throwing `Invalid webhook signature` on mismatch.
- **Custom Payload Transforms** — Accepts `inboundTransform(payload)` to adapt arbitrary third-party JSON payloads.

### 3. Gmail Pub/Sub Push Webhooks (`coreblow webhooks gmail`)

The `coreblow webhooks` CLI (`src/cli/webhooks-cli.ts`) provides first-class Gmail push integration via Google Cloud Pub/Sub (`gog` watcher + Gateway webhook hook):

```bash
# Configure Pub/Sub topic, subscription, and watch on the mailbox
coreblow webhooks gmail setup --account ops@example.com --project my-gcp-project

# Run the local Gmail Pub/Sub relay targeting the Gateway hook
coreblow webhooks gmail run
```

Common flags on `coreblow webhooks gmail setup` and `run` include `--label` (default `INBOX`), `--topic` (`coreblow-gmail-watch`), `--subscription` (`coreblow-gmail-watch-push`), `--hook-url`, `--hook-token`, and `--push-endpoint`.

### 4. Platform-Native Webhook Transports

Several bundled channel plugins natively support webhook ingress instead of or alongside WebSocket/long-polling listeners (configurable via `coreblow channels add --webhook-path <path> --webhook-url <url>`), including **Telegram**, **Slack**, **Google Chat**, **Feishu**, **LINE**, **Microsoft Teams**, and **Synology Chat**.

## Related Documentation

- [Gateway Webhooks & Triggers](/guides/automation/webhooks)
- [Channels Overview](/integrations/channels)
