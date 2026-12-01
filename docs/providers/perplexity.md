---
title: Perplexity Provider
description: Configure Perplexity Sonar chat/reasoning models via PERPLEXITY_API_KEY and extensions/perplexity in CoreBlow.
---

# Perplexity Provider

In addition to grounded `web_search` lookups ([Perplexity Search Integration](/perplexity)), CoreBlow registers **Perplexity** (`extensions/perplexity`) as a model provider for Sonar search-backed completions (`perplexity/sonar-pro`, `perplexity/sonar-reasoning-pro`).

## Setup (`PERPLEXITY_API_KEY`)

Export `PERPLEXITY_API_KEY` and add a Sonar model as a primary or specialized research subagent model:

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "perplexity/sonar-pro",
        fallbacks: ["anthropic/claude-sonnet-4-6"]
      }
    }
  }
}
```

Use `coreblow models status` to confirm active credentials before routing research agents to Sonar.

## Related Documentation

- [Perplexity Search Integration](/perplexity)
- [Brave Search Integration](/brave-search)
- [Model Providers Overview](/providers/index)
