---
title: Channel Reactions & Ack Indicators
description: Scoped acknowledgement reactions and real-time agent lifecycle status emojis across messaging platforms
---

# Channel Reactions & Ack Indicators

CoreBlow gives users visual feedback inside native chat apps using two complementary mechanisms in `src/channels/`: **acknowledgement (ack) reactions** when a message is accepted, and **status reactions** that track tool execution, coding, web lookups, compaction, stalls, and completion.

## Acknowledgement Reaction Scoping

`shouldAckReaction` (`src/channels/ack-reactions.ts`) determines whether a channel adapter reacts to an inbound message based on `AckReactionScope`:

| Scope | Behavior |
| --- | --- |
| `"group-mentions"` (default) | Reacts only in mentionable group chats where `requireMention` and `canDetectMention` hold and the bot was mentioned (or bypassed mention gating) |
| `"all"` | Reacts to all direct and group messages handled by the agent |
| `"direct"` | Reacts only in 1:1 direct messages |
| `"group-all"` | Reacts to all handled group messages regardless of mention requirements |
| `"off"` / `"none"` | Disables ack reactions completely |

For WhatsApp (`shouldAckReactionForWhatsApp`), reaction gating additionally accepts `WhatsAppAckReactionMode`: `"always"`, `"mentions"`, or `"never"`, along with `directEnabled`. Adapters can also clear the temporary ack emoji after replying via `removeAckReactionAfterReply`.

## Lifecycle Status Reactions

`StatusReactionAdapter` and `StatusReactionController` (`src/channels/status-reactions.ts`) update a reaction on the triggering message to reflect live agent progress:

| State | Method | Default Emoji (`DEFAULT_EMOJIS`) |
| --- | --- | --- |
| Queued | `setQueued()` | `👀` |
| Thinking | `setThinking()` | `🤔` |
| General Tool | `setTool()` | `🔥` |
| Coding Tool (`exec`, `process`, `read`, `write`, ...) | `setTool("exec")` | `👨‍💻` |
| Web Tool | `setTool("web_search")` | `⚡` |
| Context Compaction | `setCompacting()` | `✍` |
| Soft Stall (`stallSoftMs`: 10s) | Automatic timer | `⏳` |
| Hard Stall (`stallHardMs`: 30s) | Automatic timer | `⚠️` |
| Completed | `setDone()` | `✅` |
| Failed | `setError()` | `❌` |

### Debounce & Timing Defaults (`DEFAULT_TIMING`)

- `debounceMs: 700` — Smooths rapid transitions between thinking and tool states so platforms do not hit reaction rate limits.
- `stallSoftMs: 10000` / `stallHardMs: 30000` — Surfaces long-running step indicators automatically if a model or tool call pauses.
- `doneHoldMs: 1500` / `errorHoldMs: 2500` — Hold durations available to adapters before clearing or restoring the initial emoji.

On platforms that only allow one reaction per bot or retain previous reactions (such as Discord), the adapter implements optional `removeReaction(emoji)` alongside `setReaction(emoji)` to swap emojis cleanly.

## Related Pages

- [Bot Framework](/channels/bot-framework) — Shared runtime controls across channels
- [Channel Rate Limiting](/channels/channel-rate-limiting) — Preventing reaction and edit API bursts
- [Discord](/channels/discord), [Slack](/channels/slack), [Telegram](/channels/telegram) — Platform reaction capabilities
