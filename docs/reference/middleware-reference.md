---
title: Middleware Reference
description: Technical reference for CoreBlow HTTP security headers, checkBrowserOrigin, trustedProxies, scope guards, and SSRF helpers.
---

# Middleware Reference

Technical summary of the built-in security and protocol guards enforced inside CoreBlow's Gateway HTTP and WebSocket pipeline.

## Security Guards & Helper Matrix

| Guard / Helper | Location | Enforcement Behavior |
| :--- | :--- | :--- |
| `setDefaultSecurityHeaders` | HTTP common | Sets `X-Content-Type-Options: nosniff` and `Referrer-Policy: no-referrer`; adds `X-Frame-Options: DENY` and strict `Content-Security-Policy` on Control UI responses |
| `checkBrowserOrigin` | Gateway WS/HTTP | Validates `Origin` headers against loopback or configured `gateway.controlUi.allowedOrigins` |
| `trustedProxies` resolver | Auth/IP layer | Ignores `X-Forwarded-For`, `Forwarded`, and `X-Real-IP` unless proxy source IP matches configured CIDRs (deny-by-default) |
| Auth Rate Limiter | Auth middleware | Tracks per-source auth failures in sliding windows and emits `429` + `Retry-After` (`sendRateLimited`) |
| `METHOD_SCOPE_GROUPS` | WS dispatcher | Enforces `operator.read`, `operator.write`, `operator.admin`, `operator.approvals`, and `operator.pairing`; defaults unclassified RPCs to `403` (`sendMissingScopeForbidden`) |
| `assertSafeA2aUrl` / SSRF guard | A2A & web tools | Blocks plain HTTP outside tests plus loopback, `.local`, `.internal`, and private/link-local IP ranges |

## Related Documentation

- [Gateway Middleware Concept](/user-guide/gateway/http-and-openai-api)
- [Gateway Authentication](/guides/security/authentication-and-rbac)
- [Gateway Rate Limiting](/guides/security/network-hardening)
