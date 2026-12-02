---
title: "ADR-011: Vitest Forks Pool & Scoped Testing Strategy"
description: "Architectural Decision Record enforcing Vitest forks isolation, V8 70% coverage thresholds, and clean test teardown"
read_when:
  - Reviewing architectural rationale for ADR-011: Vitest Forks Pool & Scoped Testing Strategy
---

# ADR-011: Vitest Forks Pool & Scoped Testing Strategy

## Status
Accepted

## Context
Large TypeScript ESM monorepos running native addons, timers, environment stubs, and gateway sockets suffer from worker-thread heap corruption or cross-test contamination under permissive pools.

## Decision
Standardize unit, integration, and end-to-end suites (`*.test.ts`, `*.e2e.test.ts`) on **Vitest** using the **`forks` pool exclusively** (forbidding non-`forks` pools), enforcing **70%** V8 coverage thresholds (lines/branches/functions/statements), and requiring tests to restore timers, env vars, mocks, sockets, and temp dirs cleanly so `--isolate=false` passes reliably.

## Consequences

### Positive
- Deterministic process-level isolation prevents flaky shared global state failures in 4-shard CI runs.
- Extension-scoped `pnpm test:extension <id>` keeps local feedback loops fast.

### Negative
- Slightly higher process spawn overhead compared to in-process threads.
