---
title: Agent Lifecycle Design
description: End-to-end turn lifecycle in CognitiveCoordinator — 3-Tier Auto-Bypass Router, /goal loop, Commitments, FlowEngine, 5-Gate PR runner, and Trajectory export.
---

# Agent Lifecycle Design

Every CoreBlow turn passes through a unified cognitive facade (`CognitiveCoordinator` in `src/agents/cognitive/coordinator.ts`) that wires memory recall, skill injection, adaptive model routing, verification gates, and post-turn learning into one cohesive lifecycle.

## 1. Turn Entry & Adaptive Routing

1. **3-Tier Auto-Bypass Classification (`classifyExecutionTier`)**: Inspects `touchedFiles`, `totalLocChanged`, `isQuestionOnly`, and `untrustedExecution` to avoid unnecessary orchestration overhead on lightweight chat while escalating sensitive edits strictly.
2. **Context & Skill Hydration**: Queries `unifiedHybridRecall` across Cory memory, dialectic signals, and session stores alongside `evaluatePreLlmCallHook` to attach matching `verified_active` `SKILL.md` blueprints.
3. **Adaptive Model Routing**: Resolves the optimal model across `fast`, `deep`, `local`, `coding`, `vision`, and `decision` tiers (`resolveAdaptiveModelRoute`).

## 2. Long-Running Execution Primitives

- **Persistent `/goal` Runner (`src/agents/goals/`)**: Stores goal contracts in SQLite WAL (`GoalContractStore`), re-prompts standing objectives iteratively with explicit `done` / `continue` / `wait` verdicts, and exposes `/goal status`, `/goal wait <pid>`, `/goal draft <objective>`, and `/goal cancel`.
- **Commitments Extraction (`src/commitments/`)**: Enqueues post-turn commitment scans (respecting configurable cooldowns and timezone settings) to capture follow-ups reliably without delaying user replies.
- **Interactive Dialog Flows (`src/flows/flow-engine.ts`)**: Drives multi-step wizard and diagnostic dialogs (`setup`, `channel-setup`, `doctor-repair`) with deterministic step validators and transitions.

## 3. Post-Turn Verification & Trajectory Export

When changes modify workspace files, Tier 1 and Tier 2 turns pass through `runDeterministicPrGates` (`src/agents/pr-workflow/deterministic-gates.ts`) with a `maxRetriesPerGate = 2` circuit breaker. Complete execution traces can be exported with redaction via `coreblow export-trajectory` (`src/trajectory/export.ts`) or distilled locally by EvoLoop.

## Related Documentation

- [CoreFlow Orchestration](/concepts/war-room)
- [Multi-Agent Architecture](/concepts/multi-agent)
- [Agent Debugging](/debug/agent-debug)
