---
title: Security & Incident Playbook
description: Coordinated response steps for leaked tokens, unsafe plugins, dependency vulnerabilities, and Gateway compromises
---

# Security & Incident Playbook

Use this response checklist when a credential leaks, a channel token is exposed, or an unauthorized action is suspected on a self-hosted CoreBlow deployment.

## 1. Contain Immediately

1. **Stop the Gateway / Disable Channel:** Run `coreblow gateway stop` (or stop Docker Compose) if active unauthorized sessions are running.
2. **Revoke & Rotate Exposed Credentials:**
   - Rotate `COREBLOW_GATEWAY_TOKEN` so existing WebSocket / HTTP bearer sessions invalidate immediately.
   - Rotate upstream LLM keys (`OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, etc.) and messaging bot tokens (`DISCORD_BOT_TOKEN`, `TELEGRAM_BOT_TOKEN`, `SLACK_BOT_TOKEN`).
   - Run `coreblow channels logout --channel whatsapp` or remove compromised pairing entries from `~/.coreblow/credentials/`.

## 2. Audit & Harden State

```bash
coreblow security audit --json
coreblow secrets audit
```

Inspect `~/.coreblow/sessions/` transcripts and recent `cron` jobs (`coreblow cron list --all`) to verify no unauthorized scheduled jobs remain persisted.

## 3. Reporting Core Vulnerabilities

Do **not** post live exploits, tokens, or private keys in public GitHub issues. Report security vulnerabilities privately via [GitHub Security Advisories](https://github.com/coreblow/coreblow/security/advisories) or contact maintainers directly.

## Related Pages

- [Security Overview](/guides/security) — Gateway threat model & sandboxing
- [Community Rules](/community/rules) — Baseline safety & confidentiality rules
