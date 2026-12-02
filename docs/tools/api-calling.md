---
title: API Calling & HTTP Request Tools
description: Outbound http_request tool, direct POST /tools/invoke HTTP harness, SSRF guards, and SecretRedactor output masking in CoreBlow.
---

# API Calling & HTTP Request Tools

CoreBlow provides structured HTTP invocation natively via `http_request` (`COREBLOW_OPENAI_TOOLS`), webhook triggers (`webhook_inspect`), and outbound REST/GraphQL/A2A connectors (`extensions/a2a`).

## Using `http_request` Safely

Agents use `http_request` to inspect APIs, query internal service endpoints permitted by network policy, or verify webhook payloads without spawning arbitrary `curl` shell pipelines:

- Outbound requests validate target hosts against SSRF IP/hostname guards (`ip-filtering.md`) to prevent unauthorized requests to link-local metadata endpoints (`169.254.169.254`) or private internal interfaces.
- Returned response headers and bodies automatically pass through `SecretRedactor` (`secret-redactor.ts`) to mask leaked tokens before entering turn history.

## Invoking CoreBlow Tools Over HTTP (`POST /tools/invoke`)

External automation services can call permitted CoreBlow agent tools over HTTP cleanly:

```bash
curl -sS -X POST http://127.0.0.1:18789/tools/invoke \
  -H "Authorization: Bearer $COREBLOW_GATEWAY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"tool":"http_request","args":{"url":"https://api.example.com/health"}}'
```

## Related Documentation

- [Tool API](/api/tool-api)
- [Web Search & Fetch Tools](/tools/web-search)
- [IP Filtering & SSRF Guards](/guides/security/network-hardening)
