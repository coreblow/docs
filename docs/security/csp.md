---
title: Content Security Policy (CSP) & Security Headers
description: Strict Content-Security-Policy, X-Frame-Options DENY, X-Content-Type-Options nosniff, and Referrer-Policy headers in CoreBlow Control UI.
---

# Content Security Policy (CSP) & Security Headers

CoreBlow hardens browser rendering of the Web Control UI (`src/gateway/control-ui.ts`) and all Gateway HTTP APIs (`setDefaultSecurityHeaders` in `src/gateway/http-common.ts`) with strict security response headers.

## Enforced HTTP & Control UI Headers

| Header | Value / Enforcement | Protected Surface |
| :--- | :--- | :--- |
| `X-Content-Type-Options` | `nosniff` | All Gateway HTTP routes |
| `Referrer-Policy` | `no-referrer` | Prevents URL/referer metadata leakage |
| `X-Frame-Options` | `DENY` | Web Control UI (`dist/control-ui/`) |
| `Content-Security-Policy` | Strict self/script/style policy | Blocks inline XSS and unauthorized frame ancestors in Web Control UI |

## Defense Against XSS & UI Redressing

1. **No external script CDNs**: The Control UI bundle compiles self-contained assets locally (`pnpm ui:build`), allowing CSP rules to forbid arbitrary external script origins cleanly.
2. **Token hygiene**: `?token=` / `#token=` parameters clear immediately on load via `history.replaceState` alongside `Referrer-Policy: no-referrer`.
3. **Framing ban**: `X-Frame-Options: DENY` paired with CSP `frame-ancestors 'none'` guarantees the operator console cannot be embedded silently inside attacker iframes.

## Related Documentation

- [CORS & Browser Origin Protection](/security/cors)
- [Web Control UI](/web/web-ui)
- [Middleware Reference](/reference/middleware-reference)
