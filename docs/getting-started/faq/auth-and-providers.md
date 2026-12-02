---
title: "FAQ: Auth, Providers, Rate Limits & Timeouts"
description: Fix missing API keys, SecretRef errors, model prefix errors, HTTP 429 cooldowns, stuck sessions, and request timeouts.
read_when:
  - Resolving 401/403 API key errors or SecretRef failures
  - Fixing unknown model IDs, HTTP 429 rate limits, or timeout / stuck-session warnings
---

# FAQ: Auth, Providers, Rate Limits & Timeouts

## Why am I getting `401 Unauthorized` or `SecretRef resolution failed`?
1. Probe active credentials and secrets hygiene:
   ```bash
   coreblow models status --probe
   coreblow secrets audit
   ```
2. Verify API keys (`ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `GEMINI_API_KEY`, etc.) are available inside your **daemon environment** (`systemd` unit `EnvironmentFile`, LaunchAgent plist, or Docker Compose `.env`), not only inside an interactive terminal tab.
3. For multi-account messaging channels, verify credentials live under `channels.<provider>.accounts.<id>`.

## Why does my model fail with `model not found` or context length errors?
- Confirm available models via `coreblow models list`. Use `<provider>/<model>` prefixes (for example `openai/gpt-5.4`, `anthropic/claude-sonnet-4-6`, `ollama/qwen3:8b`) or configured aliases.
- Check local model (`ollama` / `vllm`) tool-calling support and `contextWindow` config so automatic context compaction triggers before prompt limits overflow.

## How do I handle HTTP `429 Too Many Requests` or quota exhaustion?
- **Fallback Chains & Credential Pools:** Add multiple keys under credential pooling (`src/providers/credential-pool.ts`) and configure ordered `agents.defaults.model.fallbacks` + **Daybreak** quota-window routing (`src/providers/decision-router.ts`) so cooldowns fail over cleanly without dropping turns.
- **Reduce Token Velocity:** Enable inbound message debouncing (`messages.inbound.debounceMs`), use `/compact` on long sessions, pass `--light-context` on high-frequency Cron jobs, and let recurring top-of-hour Cron schedules keep their default `5m` stagger (`DEFAULT_TOP_OF_HOUR_STAGGER_MS`).
- **Sender Floods:** `ChannelSecurityGuard` (`src/channels/security.ts`) caps inbound senders at `30` messages / `60s` and deduplicates spam bursts automatically.

## Why do long shell steps or local LLMs hit timeouts?
- Gateway session monitor logs stuck-session warnings after `diagnostics.stuckSessionWarnMs` (default `120000` ms / `2` minutes). For slow local CPU inference or long builds, increase cron `--timeout-seconds` (e.g. `600`) and run background processes asynchronously rather than holding synchronous tool calls open.
- Incoming webhook receivers (e.g. Microsoft Teams `30s` HTTP limit) must acknowledge HTTP `200`/`202` promptly while work runs inside Gateway queues. Run `coreblow doctor --net` and `corebench rtt` to isolate network latency from model time-to-first-token.

## Related Pages

- [Providers & Adaptive Routing](/user-guide/providers-and-routing)
- [Profiling & Resource Limits](/guides/observability/profiling-and-resources)
