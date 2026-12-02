---
title: Testing Guide
description: Running Vitest (forks pool), 70% V8 coverage checks, extension-scoped suites, and clean test isolation in CoreBlow
---

# Testing Guide

CoreBlow uses **Vitest** across unit (`*.test.ts`) and end-to-end (`*.e2e.test.ts`) suites with V8 coverage thresholds of **70%** across lines, branches, functions, and statements.

## Common Test Commands

```bash
# Full Vitest suite
pnpm test

# Full suite with V8 coverage enforcement
pnpm test:coverage

# Targeted local debugging (use -- wrapper)
pnpm test -- src/routing/resolve-route.test.ts

# Fast scoped extension tests
pnpm test:extension --list
pnpm test:extension discord

# 3-shard Gateway CI lane locally
pnpm test:gateway
```

## Mandatory Isolation Rules

- **Strict `forks` Pool Only:** CoreBlow keeps Vitest on `forks` exclusively—never switch to `threads` or non-`forks` pools.
- **Must Stay `--isolate=false` Clean:** Every test must clean up fake timers (`vi.useRealTimers()`), environment stubs (`vi.unstubAllEnvs()`), globals, mocks, open sockets, temp directories, and module-level caches in `afterEach`/`afterAll`.

## Pre-Commit & Documentation Tests

- Enable `prek` hooks with `prek install` (`FAST_COMMIT=1` skips repo-wide format/check inside the commit hook only).
- In `coreblow/docs`, run `CI=true COREPACK_ENABLE_DOWNLOAD_PROMPT=0 pnpm test` to validate docs hygiene, link audits, Mintlify anchors, and the 8-pillar coverage test suite.

## Related Pages

- [Testing Reference Help](/guides/testing-suites) — Detailed CLI, extension, and desktop test notes
- [CI Workflows](/ci) — GitHub Actions CI & Gateway shard setup
