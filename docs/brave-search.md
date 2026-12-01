---
title: Brave Search Integration
description: Configure Brave Search (BRAVE_API_KEY) as CoreBlow's real-time web_search backend for grounded online research.
---

# Brave Search Integration

Connect CoreBlow's `web_search` tool (`src/web-search/runtime.ts` and `extensions/brave`) to the Brave Search API for fast, independent web results inside agent sessions and CoreFlow research tasks.

## Configuration (`coreblow.json` & Environment)

Set `BRAVE_API_KEY` cleanly in your environment or reference it in `coreblow.json`:

```json5
{
  tools: {
    web: {
      search: {
        enabled: true,
        provider: "brave",
        apiKey: "${BRAVE_API_KEY}"
      }
    }
  }
}
```

Or run `coreblow configure --section web` to bind your API key interactively and verify credential resolution (`src/web-search/credential-resolver.ts`).

## Auto-Detection & Sandboxed Execution

`sortWebSearchProvidersForAutoDetect` discovers configured search credentials automatically across Brave, Perplexity, Exa, Tavily, DuckDuckGo, and SearXNG (`extensions/*`). Inside sandboxed sessions (`resolveWebSearchEnabled`), web search honors configured policy allowlists and SSRF domain rules cleanly.

## Related Documentation

- [Perplexity Integration](/perplexity)
- [Search API](/api/search-api)
- [Environment Variables](/reference/env-vars)
