---
title: Microkernel Design Architecture
description: Hybrid OOP/DOP microkernel architecture, ServiceRegistry topological dependency boot/shutdown, and Core-vs-CoreHub isolation in CoreBlow.
---

# Microkernel Design Architecture

CoreBlow separates side-effecting infrastructure cleanly from deterministic inference and orchestration logic using a **Hybrid Object-Oriented Programming (OOP) + Data-Oriented Programming (DOP)** microkernel (`src/gateway/microkernel-services.ts` and `src/gateway/service-registry.ts`).

## Hybrid OOP + DOP Boundary

- **OOP GatewayServices (`GatewayService`)**: Own mutable handles, SQLite connections, filesystem locks, timers, and lifecycle hooks (`start()`, `stop()`, `health()`).
- **Pure DOP Functions**: Transform immutable data contracts (such as `distillTrajectoryToSkillCandidate`, `classifyExecutionTier`, `unifiedHybridRecall`, and `prepareZeroStallCompaction`) with zero global side effects, making hot-path logic straightforward to test and reason about.

## Deterministic Topological Boot & Shutdown

`ServiceRegistry.topologicalOrder()` computes a deterministic acyclic boot order across all `12` registered kernel services before any HTTP or WebSocket traffic is accepted:

1. **Level 0 (Root authorities)**: `provider-runtime`, `voice-runtime`, `extension-tier-policy`.
2. **Level 1 (Runtime & local memory)**: `rag-runtime`, `tool-runtime`, `cory-memory` (depends strictly on `provider-runtime`, never CoreHub), `corehub-app-store`.
3. **Level 2 (Execution & evolution)**: `browser-runtime`, `cory-skill-synthesizer`.
4. **Level 3 (Orchestration & wiki)**: `war-room-orchestrator`, `cory-knowledge-scribe`.
5. **Level 4 (Deterministic workflow gates)**: `pr-workflow-orchestrator`.

Shutdown iterates in reverse topological order so dependent orchestrators drain cleanly before underlying memory stores or provider pools close.

## Kernel Sovereignty Guarantee

`cory-memory`, `cory-skill-synthesizer`, and `cory-knowledge-scribe` initialize offline with zero API keys, Docker containers, or CoreHub storefront dependencies. Disabling external plugins never compromises local memory, skill recall, or workspace safety.

## Related Documentation

- [Architecture Overview](/architecture)
- [Agent Lifecycle Design](/design/agent-lifecycle)
- [Memory Architecture Design](/design/memory-architecture)
