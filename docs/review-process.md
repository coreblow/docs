---
title: Review Process & Quality Gates
description: PR verification gates (pnpm check, pnpm build, pnpm test), CODEOWNERS approvals, and docs synchronization
---

# Review Process & Quality Gates

Every pull request targeting `main` in `coreblow/coreblow` must satisfy automated verification gates and peer review requirements before landing cleanly on linear history.

## Verification Gates

| Gate | Scope | Command |
| --- | --- | --- |
| **Local Dev Gate** | Oxlint, Oxfmt formatting (`pnpm format`), `pnpm tsgo` typecheck, and scoped unit tests | `pnpm check && pnpm test -- <path>` |
| **Build Surface Gate** | Mandatory whenever changes touch build outputs, packaging, lazy-loading boundaries, or published SDK/CLI surfaces | `pnpm build` |
| **Landing Gate** | Full verification bar before landing onto `main` | `pnpm check && pnpm test && pnpm build` |
| **Docs Governance Gate** | In `coreblow/docs`, anti-stub ratchet (`8/8 enforced`), hygiene check, internal link audit, Mintlify anchor audit, and snapshot sync | `pnpm run docs:sync-snapshot && pnpm check && pnpm test` |

## Reviewer Checklist

- **No `@ts-nocheck` or `no-explicit-any` bypasses:** Root causes fixed with explicit types or narrow helpers.
- **No static + dynamic mixed imports:** Lazy boundaries use dedicated `*.runtime.ts` modules.
- **Channel & Plugin Consistency:** Refactors to shared routing, pairing, or docs account for both built-in channels and `extensions/*` workspace plugins.
- **Protected `CODEOWNERS` Paths:** Changes touching security-critical auth, pairing, sandbox, or CI workflows require listed owner approval.

## Related Pages

- [Testing Guide](/testing-guide) — Vitest `forks` pool & coverage rules
- [Branching Strategy](/branching-strategy) — Rebase & commit hygiene
