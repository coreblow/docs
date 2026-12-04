---
title: CoreFlow & 12-Service Microkernel Architecture
description: Service-isolated microkernel architecture, ServiceRegistry topological boot across 12 kernel services, and CoreFlow 3-tier orchestration with 5 deterministic PR gates.
read_when:
  - Understanding CoreBlow internal microkernel services and startup order
  - Configuring CoreFlow multi-agent orchestration, Kanban DAGs, or deterministic PR gates
---

# CoreFlow & 12-Service Microkernel Architecture

CoreBlow separates side-effecting runtime infrastructure cleanly from pure inference and orchestration transforms using a **Service-Isolated Microkernel** (`src/gateway/microkernel-services.ts`, `src/gateway/service-registry.ts`) paired with the **CoreFlow** multi-agent orchestration engine (`src/agents/war-room/`, `src/agents/cognitive/tier-router.ts`, `src/agents/pr-workflow/deterministic-gates.ts`).

## Stateful Service Boundaries & Deterministic Pipelines

- **Stateful `GatewayService` Modules:** Own mutable runtime handles such as SQLite WAL connections, file locks, timers, HTTP/WebSocket sockets, and `start()` / `stop()` / `health()` lifecycles.
- **Deterministic Data Pipelines:** Perform deterministic transforms over immutable state snapshots (`classifyExecutionTier`, `unifiedHybridRecall`, `distillTrajectoryToSkillCandidate`, `prepareZeroStallCompaction`) without hidden global side effects.

## Deterministic Boot Across 12 Microkernel Services

`ServiceRegistry.topologicalOrder()` computes a deterministic acyclic boot graph across all **12 canonical microkernel services** (`docs/_generated/surface-snapshot.json`) before accepting external requests, shutting down in exact reverse order:

| Topological Level | Service IDs | Responsibilities |
| --- | --- | --- |
| **Level 0 (Root Authorities)** | `provider-runtime`, `voice-runtime`, `extension-tier-policy` | LLM provider registry & cooldown pools, voice/TTS synthesis, extension trust-tier policy |
| **Level 1 (Runtime & Local Memory)** | `rag-runtime`, `tool-runtime`, `cory-memory`, `corehub-app-store` | Vector/lexical RAG retrieval, typed tool execution, local SQLite Cory 4-layer memory (`provider-runtime` dependency only), CoreHub marketplace store |
| **Level 2 (Execution & Evolution)** | `browser-runtime`, `cory-skill-synthesizer` | Headless Playwright/Chromium sandboxes, EvoLoop skill distillation & Wilson scoring |
| **Level 3 (Orchestration & Wiki)** | `war-room-orchestrator`, `cory-knowledge-scribe` | CoreFlow multi-agent coordination (`war-room-orchestrator`), structured Cory markdown wiki synthesis |
| **Level 4 (Workflow Gates)** | `pr-workflow-orchestrator` | Deterministic verification gates (`tsgo`, `check`, Vitest, secret scan, diff auditor) |

Notice the strict isolation invariant: `cory-memory` depends strictly on `provider-runtime` for optional embeddings—never on `corehub-app-store`—so offline memory remains completely sovereign.

## CoreFlow Orchestration & 3-Tier Auto-Bypass Router

To eliminate multi-agent overhead on straightforward prompts while enforcing strict verification on high-impact edits, `classifyExecutionTier` routes every task dynamically:

| Tier | Mode Constant | Trigger Criteria | Execution & Verification |
| --- | --- | --- | --- |
| **Tier 0** | `auto_bypass_single_agent` | Question-only turn, or `<= 2` non-sensitive files AND `< 50` LOC changed | Direct single-agent execution (`skipCoreFlow: true`) |
| **Tier 1** | `verified_single_agent` | Standard code edit (`<= 8` files, no sensitive paths, `>= 50` LOC or `> 2` files) | Verified single-agent run + **Gates 1–4** |
| **Tier 2** | `isolated_coreflow` | `untrustedExecution`, `> 8` files, or sensitive paths (`src/security/`, `src/auth/`, `.github/workflows/`, `package.json`) | Isolated CoreFlow swarm + **Gates 1–4 + Gate 5** |

### Deterministic 5-Gate Runner & Circuit Breaker

`runDeterministicPrGates` validates edits locally via zero-token checks first (CoreFlow does not auto-merge live GitHub PRs):

1. **Gate 1 — `typecheck`:** `./node_modules/.bin/tsgo --noEmit`
2. **Gate 2 — `lint`:** `pnpm check`
3. **Gate 3 — `unit_tests`:** `pnpm exec vitest run`
4. **Gate 4 — `security`:** Diff secret scan (`scanAddedLinesForSecrets`) + `isForbiddenPath` checks
5. **Gate 5 — `diff_auditor` (Tier 2 only):** Single-pass diff-only auditor inspecting verified patches

Every failing gate enforces a `maxRetriesPerGate = 2` retry ceiling (`circuit_breaker_tripped`), halting cleanly after three attempts (`1 + 2` retries) instead of looping infinitely.

## Triggering CoreFlow via `/goal`, Kanban & `coreblow flows`

- Type `/goal <objective>` in TUI (`coreblow tui`), Web Control UI (`chat` tab / `goals.*` RPCs), or messaging DMs to launch durable multi-step TaskFlows.
- Inspect background flows and tasks from CLI:
  ```bash
  coreblow flows list
  coreblow flows show <flowId>
  coreblow kanban
  ```

## Related Guides

- [Agents & Execution Lifecycle](/user-guide/agents-and-lifecycle)
- [Cory 4-Layer Memory & RAG](/user-guide/memory-and-rag)
- [Workflows & TaskFlows](/guides/automation/workflows-and-taskflows)
