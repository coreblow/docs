---
title: Plugins Architecture Concept
description: Tier A npm-packaged CoreBlow plugins vs Tier B SKILL.md V2 skills, fault containment, capability consent, and CoreHub distribution.
---

# Plugins Concept

In CoreBlow's two-tier extensibility model (`ExtensionTierPolicy`), **plugins** form **Tier A**: executable code bundles packaged with `coreblow.plugin.json` and `package.json`, clearly separated from both core microkernel authorities (`cory-memory`, `provider-runtime`) and zero-code **Tier B `SKILL.md` V2** prompts.

## What Plugins Can Register

Through `CoreBlowPluginApi`, loaded plugins can register:

- **Messaging channels** (`discord`, `slack`, `telegram`, `whatsapp`, `msteams`, `matrix`, `signal`, etc.).
- **Model & search providers** (`anthropic`, `openai`, `ollama`, `brave`, `perplexity`, `elevenlabs`, etc.).
- **Agent tools & MCP bridges** (`COREBLOW` tool definitions exposed with `${pluginId}__${toolName}` namespacing under `plugin-tools-serve`).
- **Gateway HTTP routes & WebSocket RPCs** mapped explicitly to `operator.*` scopes.
- **Lifecycle hooks & interactive chat views** (`markdownCard`, `cockpitHtmlSnippet`, `structuredBlocks`).

## Containment & Consent Guarantees

Plugins never bypass host approvals, Trust Zones, or capability consent ledgers (`CapabilityConsentLedger`), and `containPluginExecution` isolates plugin failures cleanly so one misbehaving extension cannot crash CoreBlow.

## Related Documentation

- [Extension Concept](/concepts/extensions)
- [Plugin Lifecycle](/plugins/lifecycle)
- [CoreHub Trust Model](/corehub/trust-model)
