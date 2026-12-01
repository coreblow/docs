---
title: Rate Limit Errors FAQ
description: Handle HTTP 429 provider quotas, ChannelSecurityGuard limits, and Discord/Slack/Telegram API throttling
---

# Rate Limit Errors FAQ

## Problem
Turns fail or pause with `HTTP 429 Too Many Requests`, provider auth-profile cooldowns, or channel send throttling.

## Solution
1. **Upstream LLM Provider 429s:** Add fallback models under `agents.defaults.model.fallbacks` or additional API keys/profiles so CoreBlow routes around rate-limited profiles automatically.
2. **Reduce Prompt Token Velocity:** Enable inbound debouncing (`messages.inbound.debounceMs`), compact long sessions (`/compact`), and use `--light-context` on high-frequency Cron jobs.
3. **Channel Send Limits:** CoreBlow's `draft-stream-loop` (`throttleMs`) and `StatusReactionController` (`debounceMs: 700`) already smooth updates—avoid lowering `throttleMs` aggressively on strict APIs like Telegram/WhatsApp.
4. **Inbound Sender Guard (`ChannelSecurityGuard`):** By default rejects > `30` messages per `60s` per sender (`rateLimitMax`).

## Prevention
Stagger recurring top-of-hour Cron jobs (default `5m` stagger in `src/cron/stagger.ts`) instead of forcing `--exact` on dozens of parallel jobs.

## Related Pages
- [Channel Rate Limiting](/channels/channel-rate-limiting) — Guard & stream throttling controls
- [Scheduled Tasks (Cron)](/automation/scheduled-tasks) — Stagger window configuration
