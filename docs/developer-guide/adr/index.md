---
title: "Architecture Decision Records (ADRs)"
description: "Curated index of CoreBlow's 15 Architecture Decision Records documenting monorepo structure, provider/channel contracts, memory, CoreFlow, security, and testing."
read_when:
  - Reviewing why CoreBlow chose its monorepo, microkernel, security, or testing architecture
---

# Architecture Decision Records (ADRs)

CoreBlow captures foundational engineering decisions as immutable Architecture Decision Records (`ADR-001` through `ADR-015`).

## ADR Catalog (15 Decisions)

| ADR | Title |
| --- | --- |
| [`001-monorepo-structure`](/developer-guide/adr/001-monorepo-structure) | ADR-001: Monorepo & Split-Repo Architecture |
| [`002-provider-abstraction`](/developer-guide/adr/002-provider-abstraction) | ADR-002: Unified Model Provider Abstraction |
| [`003-channel-interface`](/developer-guide/adr/003-channel-interface) | ADR-003: Channel Adapter & Normalized MsgContext |
| [`004-extension-system`](/developer-guide/adr/004-extension-system) | ADR-004: Modular Extension & Subpath SDK Boundaries |
| [`005-plugin-architecture`](/developer-guide/adr/005-plugin-architecture) | ADR-005: Plugin Architecture & CoreHub App Store |
| [`006-memory-backends`](/developer-guide/adr/006-memory-backends) | ADR-006: Local-First Cory 4-Layer Memory |
| [`007-agent-framework`](/developer-guide/adr/007-agent-framework) | ADR-007: CoreFlow Orchestration & 12-Service Microkernel |
| [`008-tool-system`](/developer-guide/adr/008-tool-system) | ADR-008: Typed Tool Registry & Native MCP Bridge |
| [`009-security-model`](/developer-guide/adr/009-security-model) | ADR-009: Defense-in-Depth Security & Sandboxing Model |
| [`010-deployment-strategy`](/developer-guide/adr/010-deployment-strategy) | ADR-010: Single-Gateway & Multi-Host Deployment Strategy |
| [`011-testing-strategy`](/developer-guide/adr/011-testing-strategy) | ADR-011: Vitest Forks Pool & Scoped Testing Strategy |
| [`012-logging-system`](/developer-guide/adr/012-logging-system) | ADR-012: Structured Subsystem Logging & Redaction |
| [`013-error-handling`](/developer-guide/adr/013-error-handling) | ADR-013: Typed Error Classification & Failover Recovery |
| [`014-config-system`](/developer-guide/adr/014-config-system) | ADR-014: JSON5 Configuration & SecretRef Schema System |
| [`015-api-design`](/developer-guide/adr/015-api-design) | ADR-015: WebSocket JSON-RPC & OpenAI HTTP Control Plane |

## Related Documentation

- [Architecture Overview](/user-guide/architecture)
- [CoreFlow & 12-Service Microkernel](/user-guide/coreflow-microkernel)
- [Developer Guide Overview](/developer-guide)
