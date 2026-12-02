---
title: Integrations Hub
description: Connect CoreBlow to 22+ messaging platforms, 25+ cloud/local model providers, Brave/Perplexity web search, and signed CoreHub plugins.
read_when:
  - Choosing or configuring a messaging channel, model provider, or CoreHub extension
  - Exploring CoreBlow's modular extension catalog
---

# Integrations Hub

CoreBlow separates platform adapters, inference providers, and storefront capabilities cleanly into modular extensions (`extensions/*`) that share unified authentication, rate limiting, `SecretRef` storage, and Trust Zone containment.

## Explore Integration Families

| Family | Capabilities Covered | Entry Guide |
| --- | --- | --- |
| **Messaging Channels** | `22` platforms (Telegram, Discord, Slack, WhatsApp, Signal, iMessage/BlueBubbles, Matrix, Teams, Google Chat, IRC, Nostr, Voice, etc.), Pairing Guard, `bindings[]` routing | [Channels Overview](/integrations/channels) |
| **Model & Search Providers** | Frontier cloud models, enterprise gateways (Bedrock, Vertex, Azure), fast open-weight clouds, sovereign local inference (Ollama, vLLM), Brave & Perplexity search | [Providers Overview](/integrations/providers) |
| **Plugins & CoreHub** | CoreHub App Store catalog, signed artifacts, SHA-256 trust proofs, capability consent, and `coreblow plugins` lifecycle | [Plugins & CoreHub](/integrations/plugins) |

## Quick Discovery Commands

```bash
# Probe configured messaging channels live
coreblow channels status --probe

# Inspect discovered cloud & local model readiness
coreblow models status

# List enabled plugins and verify CoreHub trust metadata
coreblow plugins list
```

## Related Documentation

- [Messaging Channels & Pairing Guard Overview](/user-guide/channels-overview)
- [Model Providers & Decision Router](/user-guide/providers-and-routing)
- [Plugin Development Guide](/developer-guide/plugins/overview)
