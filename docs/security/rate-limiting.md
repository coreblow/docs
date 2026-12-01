---
title: Security Rate Limiting & Quota Controls
description: Sliding-window auth lockouts, webhook 20/60s caps, pre-auth WebSocket budgets, token-bucket limiters, and execute_code execution caps in CoreBlow.
---

# Security Rate Limiting & Quota Controls

CoreBlow combines transport-level rate limiters with runtime execution budgets (`rate-limiter.ts`, `rate-quota.ts`, `token-bucket.ts`) to prevent brute-force credential attacks and runaway agent loops (`OWASP ASI06` / `ASI08`).

## Transport & Authentication Protections

- **Auth Brute-Force Limiter**: Failed Bearer tokens or invalid WebSocket `connect` proofs increment sliding-window IP counters and trigger HTTP `429 Too Many Requests` + `Retry-After` responses.
- **Pre-Auth WebSocket Connection Budget**: `attachGatewayUpgradeHandler` caps concurrent unauthenticated upgrade handshakes before RPC allocations occur.
- **Webhook Throttling (`/hooks/*`)**: Caps callers at `20` requests per `60` seconds per source with replay deduplication.

## Payload & Agent Execution Quotas

| Control Surface | Default Cap |
| :--- | :--- |
| `/v1/chat/completions` & `/v1/responses` | `20 MB` body, `8` images max |
| `POST /tools/invoke` | `2 MB` body |
| `POST /a2a` | `256 KB` body, `1000` retained tasks |
| `execute_code` sandbox bridge | `50` RPC tool calls, `300s` timeout, `50 KB` stdout |
| CoreFlow 5-Gate PR runner | `maxRetriesPerGate = 2` hard circuit breaker |

## Related Documentation

- [Gateway Rate Limiting](/gateway/rate-limiting-gw)
- [Rate Limits Reference](/reference/rate-limits-reference)
- [Guardrails & OWASP ASI01–ASI10](/concepts/guardrails)
