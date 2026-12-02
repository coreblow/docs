---
title: "Architecture Overview"
description: "CoreBlow 12-service Hybrid OOP/DOP microkernel, CoreFlow orchestration, Cory 4-layer memory, sandboxing boundaries, and satellite fleet."
read_when:
  - Understanding CoreBlow's 12-service microkernel and runtime layers
---

# CoreBlow Gateway — Architecture Overview

## System Architecture

CoreBlow is a self-hosted AI Agent-OS and Enterprise Gateway built on a **12-service Hybrid OOP/DOP microkernel** in TypeScript (`src/gateway/microkernel-services.ts`). Stateful authorities (SQLite WAL ledgers, CoreHub tier policies, CoreFlow orchestration, browser cleanup, and registries) stay behind explicit `GatewayService` OOP boundaries, while hot paths (prompt assembly, RRF ranking, SSE streaming, model routing, and skill distillation) execute as pure Data-Oriented Programming (DOP) transforms.

```
+------------------------------------------------------------------------+
|                         CoreBlow Control Plane                         |
+------------------------------------------------------------------------+
|                    12-Service Hybrid Microkernel                       |
|  * provider-runtime        * tool-runtime        * cory-memory         |
|  * rag-runtime             * browser-runtime     * cory-skill-synthesizer |
|  * voice-runtime           * extension-tier-policy * corehub-app-store |
|  * war-room-orchestrator   * cory-knowledge-scribe * pr-workflow-orchestrator |
+------------------------------------------------------------------------+
|                  Runtime & Security Sandbox Layer                      |
|  * macOS Seatbelt (sandbox-exec)  * Linux Bubblewrap / Docker Containers |
|  * Cloud MicroVMs                 * per-channel-peer DM Scope          |
|  * AST Skill Guard & SSRF Guards  * JSONL Transcripts & Audit Logs     |
+------------------------------------------------------------------------+
```

## The 12-Service Microkernel (`ServiceRegistry`)

Every service registers explicitly with deterministic topological boot dependencies (`topologicalOrder()`) in `src/gateway/microkernel-services.ts` and tears down safely in reverse order:

| Service ID | Dependencies | Role |
| :--- | :--- | :--- |
| `provider-runtime` | `—` | AI model provider registry, adaptive routing, and credential failover |
| `voice-runtime` | `—` | Text-to-speech (`TtsEngine`) and voice wake runtime |
| `extension-tier-policy` | `—` | Enforces Core vs. CoreHub on-demand capability boundaries |
| `rag-runtime` | `provider-runtime` | Document loading, recursive chunking, and MMR retrieval pipeline |
| `tool-runtime` | `provider-runtime` | Native tool registry, policy enforcement, and execution dispatch |
| `cory-memory` | `provider-runtime` | Local-first Cory 4-layer Markdown + SQLite WAL/FTS5 memory (never CoreHub-dependent) |
| `corehub-app-store` | `extension-tier-policy` | CoreHub storefront catalog, user consent gates, staging, and rollback |
| `browser-runtime` | `tool-runtime` | Managed Playwright/CDP browser session lifecycle and cleanup |
| `cory-skill-synthesizer` | `cory-memory` | EvoLoop `SKILL.md` V2 synthesizer, Wilson scorer, and 3-gate AST guard |
| `war-room-orchestrator` | `cory-skill-synthesizer`, `provider-runtime` | CoreFlow specialist multi-agent coordination and Kanban DAG |
| `cory-knowledge-scribe` | `cory-memory`, `cory-skill-synthesizer` | Background decision wiki compilation and prepared zero-stall compaction |
| `pr-workflow-orchestrator` | `tool-runtime`, `war-room-orchestrator` | Deterministic 5-gate verification runner with 2-retry circuit breaker |

## Related Documentation

- [Microkernel Design](/user-guide/architecture)
- [CoreFlow Orchestration](/user-guide/coreflow-microkernel)
- [Cory 4-Layer Memory](/user-guide/memory-and-rag)
- [EvoLoop Cognitive Skills](/user-guide/tools-and-skills)
