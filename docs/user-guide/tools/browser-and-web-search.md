---
title: "Browser Automation & Web Search Tools"
description: "Browser automation (BrowserTool, exact-origin vault:// autofill) paired with real-time web_search (Brave, Perplexity, Exa, Tavily, DuckDuckGo, SearXNG), web_fetch, and SSRF protection."
read_when:
  - Automating authenticated browsers cleanly with vault.enc
  - Enabling live web_search and web_fetch with outbound SSRF guards
---

# Browser Automation & Web Search Tools

Browser automation (BrowserTool, exact-origin vault:// autofill) paired with real-time web_search (Brave, Perplexity, Exa, Tavily, DuckDuckGo, SearXNG), web_fetch, and SSRF protection.

## Browser Automation & Credential Vault Tools

CoreBlow's browser subsystem (`extensions/browser`, `BrowserTool`, and `browser_action`) provides deterministic browser navigation, visual inspection, screenshot capture, and encrypted credential autofill for authenticated web workflows.

### Browser Lifecycle & Companion Node Proxy

- **Gateway browser runtime (`browser-runtime` microkernel service)**: Launches and cleans up managed browser contexts automatically when sessions end (`cleanupBrowserSessionsForLifecycleEnd`).
- **Node host browser proxy (`NODE_BROWSER_PROXY_COMMAND`)**: Routes browser calls seamlessly to paired macOS/desktop companion nodes when headless servers lack local GUI displays.

### Zero-Exposure Credential Vault Integration (`vault.enc`)

For authenticated logins or two-factor (`otpauth://totp/...`) flows, `BrowserTool` integrates exclusively with CoreBlow's **Browser-Only Encrypted Credential Vault** (`src/security/credential-vault.ts`, `vault.enc` mode `0600`):

- Performs dual exact-origin DOM verification (`normalizeVaultOrigin`) before filling secrets — wildcard origins (`*`) are rejected.
- `vault://` placeholders resolve directly inside the browser autofill layer and are never exposed in LLM prompt history, shell environments, or Gateway logs.

## Web Search & Fetch Tools

Keep agent answers grounded in live documentation and public data using CoreBlow's `web_search`, `web_fetch`, `url_metadata`, and `rss_feed_read` tools (`src/web-search/`).

### Configurable Search Providers (`web_search`)

`sortWebSearchProvidersForAutoDetect` discovers configured search credentials across six supported search integrations (`extensions/*`):

- [Brave Search](/integrations/providers/search-providers) (`BRAVE_API_KEY`)
- [Perplexity](/integrations/providers/search-providers) (`PERPLEXITY_API_KEY`)
- Exa (`extensions/exa`), Tavily (`extensions/tavily`), DuckDuckGo (`extensions/duckduckgo`), and self-hosted SearXNG (`extensions/searxng`).

Configure preferred providers interactively with `coreblow configure --section web`.

### Outbound SSRF & Content Isolation Protections

Every outbound `web_fetch` and `url_metadata` request enforces strict DNS/IP SSRF guards blocking private RFC1918 networks, loopback interfaces, link-local cloud metadata IPs (`169.254.169.254`), `.local`, and `.internal` targets. Fetched HTML enters turn context inside untrusted content wrappers (Zone `0`), preventing silent mutation of private Cory memory.

## Related Documentation

- [Firecrawl Search & Scrape](/user-guide/tools/firecrawl)
- [Web Search Providers](/integrations/providers/search-providers)
- [Browser CLI](/cli/browser)
