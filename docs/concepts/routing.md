---
title: Adaptive Decision Router
description: 6-tier task routing (fast, deep, local, coding, vision, decision) and Daybreak 5h/24h quota-window failover in src/providers/decision-router.ts.
---

# Adaptive Decision Router & Daybreak Failover

CoreBlow's **Adaptive Decision Router** (`src/providers/decision-router.ts`) routes model requests across configured cloud and sovereign local backends using **6 task tiers** and automatic **Daybreak quota-window failover** when 5h/24h token windows exhaust or hit rate-limit cooldowns.

## Six Task Tiers (`SubagentRouteTier`)

Requests classify cleanly into explicit capability tiers (`DEFAULT_TIER_ROUTES`):

- `fast` — Low-latency classification, summaries, and lightweight tool steps.
- `deep` — Multi-step architectural reasoning and deep debugging.
- `local` — Privacy-first local inference (`ollama` / `vllm`) with zero external network egress.
- `coding` — Code generation, refactoring, and diff analysis.
- `vision` — Image inspection and multimodal screenshot analysis.
- `decision` — Structured routing, policy evaluation, and coordinator arbitration.

## Daybreak Quota Failover (`UsageWindowGauge`)

When a primary cloud provider approaches its rolling 5h/24h usage window limit or enters `cooldownUntilMs`:

1. **Daybreak Failover** switches the run seamlessly to the tier's configured `fallbackProviderId` / `fallbackModelId` (`daybreakSwitched: true`).
2. If cloud fallbacks are unavailable or exhausted, Daybreak degrades safely to local `ollama` (`localModel`) or `vllm/default` rather than failing the user's session.
3. Operators can override active models anytime mid-session via `/model` or `coreblow model`.

## Related Documentation

- [Routing Reference](/reference/routing-reference)
- [Model Providers Overview](/providers/index)
- [Provider Reliability](/providers/provider-reliability)
