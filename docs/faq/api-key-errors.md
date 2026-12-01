---
title: API Key & Credential Errors FAQ
description: Resolve missing API keys, invalid SecretRef references, expired OAuth profiles, and 401/403 authentication errors
---

# API Key & Credential Errors FAQ

## Problem
Agent runs or channel probes fail with `401 Unauthorized`, `403 Forbidden`, `missing API key`, or `SecretRef resolution failed`.

## Solution
1. Check resolved model credentials and auth profile states:
   ```bash
   coreblow models status --probe
   coreblow secrets audit
   ```
2. Verify that environment variables (`OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `GEMINI_API_KEY`, `DISCORD_BOT_TOKEN`, `TELEGRAM_BOT_TOKEN`) are exported in the **daemon environment** (systemd unit / Docker `.env` / LaunchAgent), not only in an interactive shell.
3. For named multi-account channels, verify credentials live under `channels.<provider>.accounts.<id>` rather than assuming default account fallback.

## Prevention
Store secrets via `SecretRef` (`coreblow secrets configure`) and run `coreblow security audit` after rotating keys.

## Related Pages
- [SecretRef & Secrets CLI](/cli/secrets) — Credential storage and resolution
- [Provider Debugging](/debug/provider-debug) — Provider auth inspection
