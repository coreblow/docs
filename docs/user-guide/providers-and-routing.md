---
title: Model Providers, Credential Pools, and Decision Router
description: Unified ProviderRegistry across cloud and local engines, multi-key cooldown rotation, 6-tier Adaptive Decision Router, Daybreak 5h/24h quota failover, and local Ollama/vLLM discovery.
read_when:
  - Configuring primary models, fallback chains, and credential pools
  - Routing specialized workloads across fast, deep, local, coding, vision, and decision tiers
  - Setting up sovereign local inference with Ollama, vLLM, or LM Studio
---

# Model Providers, Credential Pools, and Decision Router

CoreBlow routes inference requests through a unified `ProviderRegistry` (`src/providers/provider-registry.ts`), keeping prompts, tools, memory, and channels completely portable across cloud APIs and sovereign local hardware.

## Model-Agnostic First-Run Posture

CoreBlow never hardcodes or silently bills a proprietary cloud model before you choose one: `defaultModel` stays `null` until explicitly selected during `coreblow onboard`, switched via `coreblow model` / `/model`, or configured in `~/.coreblow/coreblow.json`. Combined with `COREBLOW_STATE_DIR`, separate workspaces or CI runners remain cleanly isolated.

## Multi-Key Credential Pools (`credential-pool.ts`)

Instead of relying on a single brittle API key, configure multiple credential profiles per provider:

- **Automatic `429` Cooldown Rotation**: When an active API key encounters rate limits, it moves temporarily into exponential cooldown while healthy keys in the pool continue serving requests transparently.
- **Zero UI Secret Exposure**: Control UI views (`/api/corehub/providers/pools`) display masked key hints via `maskApiKey` cleanly without ever returning plaintext secrets.

## 6-Tier Adaptive Decision Router (`src/providers/decision-router.ts`)

Subagent spawns and specialized agent tasks map across **six capability tiers** (`SubagentRouteTier` / `DEFAULT_TIER_ROUTES`):

| Tier | Workload Focus | Typical Target |
| --- | --- | --- |
| `fast` | Low-latency triage, formatting, classification, quick tool turns | Fast frontier mini/flash models |
| `deep` | Complex architecture, multi-file debugging, heavy synthesis | High-reasoning frontier models |
| `local` | Privacy-sensitive data or zero-egress execution | Local `ollama` / `vllm` backends |
| `coding` | Patch generation, type diagnostics, refactoring | Code-tuned reasoning models |
| `vision` | Screenshots, UI inspection, diagram/image understanding | Multimodal vision models |
| `decision` | Policy arbitration, CoreFlow coordination, structured routing | High-reliability coordinator models |

## Daybreak Quota-Window Failover (`UsageWindowGauge`)

When a primary cloud provider approaches its rolling **5-hour or 24-hour quota ceiling** or hits `cooldownUntilMs`:

1. **Daybreak Failover** routes subsequent turns automatically to the tier's configured `fallbackProviderId` / `fallbackModelId` (`daybreakSwitched: true`).
2. If all cloud fallbacks are exhausted or offline, Daybreak degrades safely to configured local inference (`ollama` / `vllm/default`) rather than aborting mid-task.

## Sovereign Local Discovery (`autoDiscoverRuntimeEndpoints`)

On startup and inside the Control UI **Models** (`models`) tab, `probeLocalOllamaModels` and `autoDiscoverRuntimeEndpoints` scan standard loopback ports (such as Ollama on port `11434`, vLLM, and LM Studio) to populate local models automatically with zero outbound internet traffic.

## Related Documentation

- [Model Parameters & Sampling](/user-guide/model-parameters)
- [Model Providers Directory](/integrations/providers)
- [Add a Custom Provider](/guides/custom-provider)
- [Models CLI Reference](/cli/models)
