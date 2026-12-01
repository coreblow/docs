---
title: Contributing Guide
description: PR guidelines, acceptance scope, local verification gates, and CoreBlow engineering standards
---

# Contributing Guide

Thank you for helping improve **CoreBlow** (`CONTRIBUTING.md`). Keep contributions focused, tested, and aligned with CoreBlow's local-first architecture.

## What We Welcome

1. **Bug Fixes & Small Focused Improvements:** Open a concise pull request backed by targeted tests.
2. **New Features & Architecture Changes:** Open a [GitHub Discussion](https://github.com/coreblow/coreblow/discussions) first to align on design before writing large implementations.
3. **Not Accepted Without Prior Request:** Refactor-only PRs or test/CI-only churn targeting already tracked `main` issues.

## Pre-Submission Checklist (`pnpm check` & `pnpm test`)

1. Run static checks and builds (`pnpm build && pnpm check`).
2. Run scoped tests (`pnpm test:extension <id>` for extensions, or `pnpm test -- <path>`) and verify tests clean up timers, mocks, env vars, sockets, and temp dirs (`--isolate=false` safe).
3. Follow coding style guidelines cleanly: strict TypeScript ESM (never `@ts-nocheck` or `no-explicit-any`), American spelling, and zero hardcoded personal paths or competitor references.
4. Use `.github/pull_request_template.md` when submitting your PR.

## Related Pages

- [Contributor Onboarding](/community/onboarding) — Local workspace setup
- [Testing Guide](/testing-guide) — Vitest `forks` pool & coverage bars
- [Style Guide](/style-guide) — Code, CLI, and docs conventions
