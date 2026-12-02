---
title: Routing Reference
description: Default 6-tier route mappings (DEFAULT_TIER_ROUTES), AgentProfileRoute schemas, UsageWindowGauge fields, and Daybreak switches in CoreBlow.
---

# Routing Reference

Reference specification for `src/providers/decision-router.ts`, defining CoreBlow's built-in 6 task tiers and Daybreak 5h/24h quota-window failover.

## Built-In Tier Defaults (`DEFAULT_TIER_ROUTES`)

| `SubagentRouteTier` | Primary Default (`providerId` / `modelId`) | Fallback Default |
| :--- | :--- | :--- |
| `decision` | `groq` / `llama-3.3-70b-versatile` | `openai` / `gpt-4o-mini` |
| `fast` | `groq` / `llama-3.3-70b-versatile` | `openai` / `gpt-4o-mini` |
| `coding` | `deepseek` / `deepseek-chat` | `ollama` / `qwen2.5-coder` |
| `deep` | `deepseek` / `deepseek-reasoner` | `openai` / `o3-mini` |
| `local` | `ollama` / configured local model | `ollama` local weights |
| `vision` | Active multimodal vision route | Configured multimodal fallback |

All defaults can be overridden globally or per agent in `coreblow.json` (`agents.defaults.model.primary` & `.fallbacks`).

## Daybreak Failover Order (`AdaptiveModelRouteDecision`)

When `UsageWindowGauge` signals `usedTokens >= windowLimitTokens` or active `cooldownUntilMs`:

1. Route switches cleanly to explicit fallback (`daybreakSwitched: true`).
2. If cloud fallbacks are exhausted or in cooldown, routes automatically to local `ollama` (`localModel`) or `vllm/default`.

## Related Documentation

- [Adaptive Decision Router](/user-guide/providers-and-routing)
- [Provider Reliability](/providers/provider-reliability)
- [Models Reference](/reference/models-reference)
