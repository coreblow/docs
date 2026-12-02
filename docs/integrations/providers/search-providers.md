---
title: "Web Search Providers (Brave & Perplexity)"
description: "Configure grounded live web search using Brave Search (BRAVE_API_KEY), Perplexity Sonar (PERPLEXITY_API_KEY), and auto-detected search plugins."
read_when:
  - Enabling web_search with Brave Search or Perplexity
  - Using Perplexity Sonar models directly alongside grounded search
---

# Web Search Providers (Brave & Perplexity)

Configure grounded live web search using Brave Search (BRAVE_API_KEY), Perplexity Sonar (PERPLEXITY_API_KEY), and auto-detected search plugins.

## Brave Search Integration

Connect CoreBlow's `web_search` tool (`src/web-search/runtime.ts` and `extensions/brave`) to the Brave Search API for fast, independent web results inside agent sessions and CoreFlow research tasks.

### Configuration (`coreblow.json` & Environment)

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

### Auto-Detection & Sandboxed Execution

`sortWebSearchProvidersForAutoDetect` discovers configured search credentials automatically across Brave, Perplexity, Exa, Tavily, DuckDuckGo, and SearXNG (`extensions/*`). Inside sandboxed sessions (`resolveWebSearchEnabled`), web search honors configured policy allowlists and SSRF domain rules cleanly.

## Perplexity Search & Provider Integration

CoreBlow integrates **Perplexity** (`extensions/perplexity`) both as a grounded real-time `web_search` provider (`src/web-search/runtime.ts`) and as an inference provider for Sonar search-grounded models.

### Web Search Configuration (`web_search`)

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

### Using Perplexity Sonar Models Directly

Configure Perplexity as a model backend (`perplexity/sonar-pro`, `perplexity/sonar-reasoning-pro`) via [Perplexity Provider Docs](/integrations/providers/search-providers) so `Adaptive Decision Router` can select Sonar models on research-heavy runs.

## Perplexity Provider

In addition to grounded `web_search` lookups ([Perplexity Search Integration](/integrations/providers/search-providers)), CoreBlow registers **Perplexity** (`extensions/perplexity`) as a model provider for Sonar search-backed completions (`perplexity/sonar-pro`, `perplexity/sonar-reasoning-pro`).

### Setup (`PERPLEXITY_API_KEY`)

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

- [Browser & Web Search Tools](/user-guide/tools/browser-and-web-search)
- [Providers Overview](/integrations/providers)
