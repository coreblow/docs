---
title: Firecrawl Web Search & Scrape
description: Search and scrape web pages into clean Markdown using the bundled extensions/firecrawl plugin (firecrawl_search, firecrawl_scrape, FIRECRAWL_API_KEY).
read_when:
  - Configuring Firecrawl as a web_search or web_fetch provider
  - Using firecrawl_search or firecrawl_scrape tools with custom base URLs
---

# Firecrawl Web Search & Scrape

The bundled **Firecrawl** plugin (`extensions/firecrawl/`, package `@coreblow/firecrawl`) registers Firecrawl as both a configurable `web_search` / `web_fetch` backend and two dedicated tools: `firecrawl_search` and `firecrawl_scrape`.

## Configuration (`FIRECRAWL_API_KEY` & Plugin Config)

Enable Firecrawl via `FIRECRAWL_API_KEY` in the Gateway environment or bind it cleanly under `plugins.entries.firecrawl.config`:

```json5
{
  plugins: {
    entries: {
      firecrawl: {
        enabled: true,
        config: {
          webSearch: {
            apiKey: "${FIRECRAWL_API_KEY}",
            baseUrl: "https://api.firecrawl.dev"
          },
          webFetch: {
            apiKey: "${FIRECRAWL_API_KEY}"
          }
        }
      }
    }
  }
}
```

- **Default Base URL (`DEFAULT_FIRECRAWL_BASE_URL`)**: `https://api.firecrawl.dev` (override via `FIRECRAWL_BASE_URL` or plugin config for self-hosted instances).
- **Default Search Timeout (`DEFAULT_FIRECRAWL_SEARCH_TIMEOUT_SECONDS`)**: `30` seconds (customizable per `firecrawl_search` call).
- Legacy `tools.web.search.firecrawl.apiKey` and `tools.web.fetch.firecrawl.apiKey` config keys also remain supported.

## Native Firecrawl Tools

- **`firecrawl_search`**: Runs `Firecrawl` search queries with optional category filters (for example `["github"]`, `["research"]`), optional scraped page content, and explicit timeout controls.
- **`firecrawl_scrape`**: Extracts clean Markdown/structured page contents when sites rely on client rendering or require structured extraction beyond plain `web_fetch`.

## Failure & Recovery

| Failure Symptom | Likely Cause | Recovery Action |
| --- | --- | --- |
| `web_search (firecrawl) needs a Firecrawl API key` | Neither `FIRECRAWL_API_KEY` nor `plugins.entries.firecrawl.config.webSearch.apiKey` is set | Export `FIRECRAWL_API_KEY` or configure via `coreblow configure --section web` |
| Connection error against custom Firecrawl server | Stale `baseUrl` or `FIRECRAWL_BASE_URL` mismatch | Verify `baseUrl` (`https://api.firecrawl.dev` by default) and Gateway network egress |

## Related Documentation

- [Browser Automation & Web Search Tools](/user-guide/tools/browser-and-web-search)
- [Web Search Providers](/integrations/providers/search-providers)
- [Network Hardening & SSRF Guards](/guides/security/network-hardening)
