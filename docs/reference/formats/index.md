---
title: Wire Formats & Data Schemas Index
description: Reference index for MsgContext envelopes, attachment caps, channel/extension/tool manifests, Gateway event/log/metric formats, and webhook schemas.
read_when:
  - Looking up exact wire payloads across messaging channels, Gateway events, or webhooks
  - Validating JSON/TypeBox shapes for CoreBlow extensions and attachments
---

# Wire Formats & Data Schemas Index

Detailed wire contracts and serialization schemas shared across CoreBlow's Gateway, channel adapters, extensions, and CLI tools.

## Format Families

| Document | Schemas Covered | Link |
| --- | --- | --- |
| **Messages & Attachments** | `MsgContext`, `RawAttachment`, `ProcessedAttachment`, media byte caps (`6`/`16`/`100` MiB), debouncer batches, API envelopes | [Messages & Attachments](/reference/formats/messages-and-attachments) |
| **Channels, Extensions & Tools** | `ChannelMeta`, `bindings[].match`, `coreblow.plugin.json`, `AnyAgentTool`, WebSocket `connect` v3 & Bearer headers | [Channels, Extensions & Tools](/reference/formats/channels-extensions-tools) |
| **Events, Health, Logs & Metrics** | Gateway WS event frames, `/healthz` & `/readyz`, `logs.tail` JSONL, `usage.status`/`cost`, rate-limit headers | [Events, Health, Logs & Metrics](/reference/formats/events-health-logs-metrics) |
| **Webhooks** | `/hooks/wake`, `/hooks/agent`, `hooks.mappings`, `X-CoreBlow-Token` header enforcement | [Webhooks Format](/reference/formats/webhooks) |

## Related Reference Sections

- [Configuration Schema & Env Vars](/reference/config)
- [Gateway HTTP & WebSocket API Reference](/reference/api)
- [Agent Workspace Templates](/reference/templates/AGENTS)
