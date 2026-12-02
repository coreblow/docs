---
title: Web Search & Fetch Tools
description: Real-time web_search (Brave, Perplexity, Exa, Tavily, DuckDuckGo, SearXNG), web_fetch, rss_feed_read, and SSRF guards in CoreBlow.
---

# Web Search & Fetch Tools

Keep agent answers grounded in live documentation and public data using CoreBlow's `web_search`, `web_fetch`, `url_metadata`, and `rss_feed_read` tools (`src/web-search/`).

## Configurable Search Providers (`web_search`)

`sortWebSearchProvidersForAutoDetect` discovers configured search credentials across six supported search integrations (`extensions/*`):

- [Brave Search](/brave-search) (`BRAVE_API_KEY`)
- [Perplexity](/perplexity) (`PERPLEXITY_API_KEY`)
- Exa (`extensions/exa`), Tavily (`extensions/tavily`), DuckDuckGo (`extensions/duckduckgo`), and self-hosted SearXNG (`extensions/searxng`).

Configure preferred providers interactively with `coreblow configure --section web`.

## Outbound SSRF & Content Isolation Protections

Every outbound `web_fetch` and `url_metadata` request enforces strict DNS/IP SSRF guards blocking private RFC1918 networks, loopback interfaces, link-local cloud metadata IPs (`169.254.169.254`), `.local`, and `.internal` targets. Fetched HTML enters turn context inside untrusted content wrappers (Zone `0`), preventing silent mutation of private Cory memory.

## Related Documentation

- [Brave Search Integration](/brave-search)
- [Perplexity Integration](/perplexity)
- [IP Filtering, Trusted Proxies & SSRF Guards](/guides/security/network-hardening)
