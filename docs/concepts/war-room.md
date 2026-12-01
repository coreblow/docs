---
title: CoreFlow Orchestration
description: CoreFlow multi-agent orchestration — 3-Tier Auto-Bypass Router (Tier 0/1/2), deterministic 5-gate PR runner with 2-retry circuit breaker, and Kanban DAG.
---

# CoreFlow Orchestration

**CoreFlow** (`src/agents/war-room/`, `src/agents/cognitive/tier-router.ts`, and `src/agents/pr-workflow/deterministic-gates.ts`) is CoreBlow's multi-agent orchestration engine — preserving backward-compatible `/api/corehub/war-room/*` and `/concepts/war-room` aliases while standardizing task routing, Kanban execution, and deterministic local verification gates.

## 3-Tier Auto-Bypass Execution Router (`classifyExecutionTier`)

To eliminate unnecessary orchestration latency on simple turns while hardening risky modifications, CoreBlow classifies every turn into one of three execution tiers:

| Tier | Mode Constant | Trigger Criteria | Gates & Orchestration |
| :--- | :--- | :--- | :--- |
| **Tier 0** | `auto_bypass_single_agent` | Question-only turn, or `<= 2` non-sensitive files AND `< 50` LOC changed | Bypasses CoreFlow and deterministic PR gates (`skipCoreFlow: true`) |
| **Tier 1** | `verified_single_agent` | Standard code edit (`<= 8` files, no sensitive paths, `>= 50` LOC or `> 2` files) | Verified single-agent run + **Gates 1–4** |
| **Tier 2** | `isolated_coreflow` | `untrustedExecution`, `> 8` files, or sensitive paths (`src/security/`, `src/auth/`, `.github/workflows/`, `package.json`) | Isolated CoreFlow swarm + **Gates 1–4 + Gate 5** |

## Deterministic 5-Gate Runner & 2-Retry Circuit Breaker

`runDeterministicPrGates` validates edits locally (CoreFlow does not perform automated live GitHub PR merging) using zero-token machine gates first:

1. **Gate 1 — `typecheck`**: `./node_modules/.bin/tsgo --noEmit`
2. **Gate 2 — `lint`**: `pnpm check`
3. **Gate 3 — `unit_tests`**: `pnpm exec vitest run`
4. **Gate 4 — `security`**: Added-diff secret scanning (`scanAddedLinesForSecrets`) and `isForbiddenPath` enforcement
5. **Gate 5 — `diff_auditor` (Tier 2 only)**: Single-pass diff-only auditor inspecting verified patches

Each failing gate is guarded by a hard retry circuit breaker defaulting to `maxRetriesPerGate = 2` (`circuit_breaker_tripped`), halting cleanly after three attempts (`1 + 2 retries`) instead of burning tokens in an infinite repair loop.

## Kanban DAG & CoreHub Route Compatibility

CoreFlow tracks delegated tasks across explicit Kanban stages:

- **War Room DAG columns (`KanbanColumn`)**: `backlog -> in_progress -> review -> done`
- **SQLite Kanban board (`kanban-db.ts` / `coreblow kanban`)**: `todo | in_progress | review | done | blocked` with atomic `claimLock` compare-and-swap and `COREBLOW_KANBAN_DB` worker pinning.
- **HTTP Endpoints**: CoreHub mounts `/api/corehub/coreflow/*` alongside backward-compatible `/api/corehub/war-room/*` and `/api/corehub/warroom/*` aliases.

## Related Documentation

- [Multi-Agent Architecture](/concepts/multi-agent)
- [Agent Lifecycle Design](/design/agent-lifecycle)
- [Architecture Overview](/architecture)
