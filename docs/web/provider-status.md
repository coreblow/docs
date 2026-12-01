---
title: Web Provider & Channel Status
description: Monitor upstream model credential pools, rate-limit cooldowns, and live channel adapters from the CoreBlow Control UI.
---

# Web Provider & Channel Status

Inspect live connectivity for upstream inference providers, credential rotation pools (`/api/corehub/providers/pools`), and configured messaging platforms (`channels` tab) directly inside the browser console.

## Credential Pool Health (`/api/corehub/providers/pools`)

For providers configured with multiple API keys or OAuth profiles, the status panel reports:

- **Masked key previews (`maskApiKey`)**: Displays safe suffixes/prefixes without ever leaking secret tokens to the DOM.
- **Active vs. Cooldown profiles**: Highlights keys temporarily paused due to HTTP `429` limits so fallback rotation remains transparent.
- **Auth & Secret Reloads**: Apply newly saved tokens without restarting active Gateway sessions (`secrets.reload`).

## Live Channel Adapter Status (`channels` & `aiAgents`)

The **Channels** tab (`channels`) runs `channels.status` queries to display real-time adapter readiness, pairing/QR flows (such as WhatsApp Web link status), webhook verification state, and bound agent IDs configured in **AI Agents** (`aiAgents`).

## Related Documentation

- [Web Model Explorer](/web/model-explorer)
- [Channel API](/api/channel-api)
- [Provider API](/api/provider-api)
