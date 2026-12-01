---
title: Reasoning & Chain of Thought
description: Configuring model reasoning effort, thinking level toggles (/think), Web Control UI collapse behavior, and channel leak suppression in CoreBlow.
---

# Reasoning & Chain of Thought

CoreBlow gives operators granular control over extended reasoning across CLI, Interactive TUI, Web Control UI, and external messaging channels — separating private deliberation from user-facing output.

## Controlling Reasoning Effort

Adjust model reasoning budgets cleanly per turn or per agent configuration:

- **Slash command (`/think` / `/reasoning`)**: Set reasoning depth interactively (for example `off`, `low`, `medium`, `high`) without restarting the Gateway.
- **3-Tier Auto-Bypass synergy**: Question-only turns and small non-sensitive edits route via Tier 0 (`auto_bypass_single_agent`), avoiding heavy deliberation latency when fast answers suffice.

## Streaming Rendering & External Egress Safety

- **Interactive Web UI & TUI**: Dedicated collapsible `<think>` blocks in Web ChatView let operators inspect step-by-step reasoning during development without cluttering transcripts.
- **Messaging channels**: Channel adapters strip internal `<think>` tags before dispatching messages to external users on Slack, Discord, Telegram, or WhatsApp, ensuring private reasoning chains and intermediate tool chatter never leak externally.

## Related Documentation

- [Web Chat Interface](/web/chat-interface)
- [Message Pipeline](/design/message-pipeline)
- [Prompt Engineering](/concepts/prompt-engineering)
