---
title: Sessions, Isolation & Threading
description: Deterministic session keys, per-channel-peer dmScope isolation, thread-bound subagents, history bounds, and unified session APIs.
read_when:
  - Understanding how CoreBlow scopes DM, group, thread, web, and cron sessions
  - Inspecting, compacting, pruning, or exporting session histories
---

# Sessions, Isolation & Threading

**Sessions** isolate conversation transcripts, working directories, active model overrides, and tool state across Web Control UI, Ink TUI, CLI, Desktop Studio, Cron jobs, and external messaging channels.

## Deterministic Session Keys & `dmScope`

Every conversation resolves cleanly to a structured `sessionKey`:

| Scope (`session.dmScope`) | Behavior | Recommended For |
| --- | --- | --- |
| `"per-channel-peer"` **(default)** | Every `(channel, peerId)` DM gets its own isolated transcript & memory | Multi-channel personal & team Gateways |
| `"per-account-channel-peer"` | Further isolates distinct named bot accounts (`accounts.<id>`) on the same channel | Multi-tenant / multi-bot hosts |
| `"main"` | Shares main operator session across configured trusted direct transports | Single-operator loopback setups |

Group rooms and native threads append room IDs and `:thread:<id>` / `:topic:<id>` segments automatically so parallel conversations never cross-talk.

## History Persistence, Caps & Compaction

- **Canonical Gateway Store & Bidirectional Bridge:** Canonical session metadata (`~/.coreblow/agents/<agentId>/sessions/sessions.json`) and per-session JSONL transcripts serve as the shared source of truth across Web Control UI (`sessions.list` / `sessions.get`), CLI (`coreblow sessions`), and CoreBlow Studio Desktop (`/api/corehub/sessions`).
- **Desktop ↔ Gateway Mirroring:** Conversations created or updated in Desktop mirror automatically to canonical keys (`agent:<defaultAgentId>:desktop:<id>`) with standard JSONL transcript lines so they appear immediately in Web Control UI and CLI. Conversely, Web, CLI, cron, and channel sessions surface in Desktop with automatic surface tagging, deduplication, and full transcript hydration.
- **Protected `main` Session:** Deleting a session through `sessions.delete` or `DELETE /api/corehub/sessions/:id` removes it from both stores while protecting the canonical `main` session (`agent:<defaultAgentId>:main`) with HTTP `400` / RPC `INVALID_REQUEST`.
- **Retrieval Bound:** `chat.history` enforces a **`128 KB`** per-message limit (`CHAT_HISTORY_MAX_SINGLE_MESSAGE_BYTES`) so huge tool outputs never freeze browser or Desktop rendering.
- **Compaction & Pruning:** Trigger compaction cleanly via `/compact`, Web Control UI `sessions.compact`, or CLI `coreblow sessions` maintenance commands.

## Native Thread Bindings (`threadBindings`)

Channels supporting threads (`discord`, `matrix` for automatic subagent/ACP thread creation; `telegram` / `feishu` in-place topics) bind child runs dynamically to dedicated threads via `ThreadBindingRegistry` (`idleHours: 24` default, max `100` bindings per channel). See [Channel Threading](/integrations/channels/threading-and-webhooks).

## Managing Sessions from CLI

```bash
coreblow sessions list
coreblow desktop --session latest   # Hand off active terminal session to Studio Desktop
coreblow export-trajectory          # Export structured trajectory JSON
```

## Related Guides

- [Channel Bridges & Bindings](/integrations/channels/routing-and-bridges)
- [Multi-Channel Routing](/integrations/channels/routing-and-bridges)
- [CLI: sessions](/cli/sessions)
