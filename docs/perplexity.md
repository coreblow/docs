---
title: Perplexity Search & Provider Integration
description: Configure Perplexity AI (PERPLEXITY_API_KEY) as a web_search provider and Sonar model provider in CoreBlow.
---

# Perplexity Search & Provider Integration

CoreBlow integrates **Perplexity** (`extensions/perplexity`) both as a grounded real-time `web_search` provider (`src/web-search/runtime.ts`) and as an inference provider for Sonar search-grounded models.

## Web Search Configuration (`web_search`)

Set `PERPLEXITY_API_KEY` in your environment and enable Perplexity under `tools.web.search` in `~/.coreblow/coreblow.json`:

```json5
{
  tools: {
    web: {
      search: {
        enabled: true,
        provider: "perplexity",
        apiKey: "${PERPLEXITY_API_KEY}"
      }
    }
  }
}
```

When enabled, agent tool calls to `web_search` return cited Perplexity answers alongside source URLs bounded by workspace SSRF and Trust Zone protections.

## Using Perplexity Sonar Models Directly

Configure Perplexity as a model backend (`perplexity/sonar-pro`, `perplexity/sonar-reasoning-pro`) via [Perplexity Provider Docs](/providers/perplexity) so `Adaptive Decision Router` can select Sonar models on research-heavy runs.

## Related Documentation

- [Brave Search Integration](/brave-search)
- [Search API](/api/search-api)
- [Perplexity Provider](/providers/perplexity)
