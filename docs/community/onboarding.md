---
title: Contributor Onboarding
description: Set up Node.js 22+, pnpm, Bun, pre-commit hooks, and local test loops in coreblow/coreblow
---

# Contributor Onboarding

Welcome to contributing to **CoreBlow**! Follow this workflow to spin up a clean local development environment in `coreblow/coreblow`.

## 1. Prerequisites

- **Node.js >= 22.12.0** (`package.json` `engines.node`)
- **`pnpm`** (workspace package manager) and optional **`bun`** (`bun <file.ts>` for fast TypeScript scripts)
- **`prek`** pre-commit hooks (`prek install`, running verification including `pnpm check`)

## 2. Clone & Bootstrap

```bash
git clone https://github.com/coreblow/coreblow.git
cd coreblow
pnpm install
pnpm build
pnpm coreblow --help
```

## 3. Fast Local Feedback Loops

- Run full lint, typecheck (`pnpm tsgo`), Oxlint, and Oxfmt checks:
  ```bash
  pnpm check
  ```
- Run targeted Vitest tests cleanly:
  ```bash
  pnpm test -- <path-or-filter>
  # Or fast extension-scoped tests:
  pnpm test:extension <extension-id>
  ```

## 4. Before Opening a Pull Request

Review [Contributing Guide](/contribution-guide), [Branching Strategy](/branching-strategy), and [Code of Conduct](/code-of-conduct), and check `.github/pull_request_template.md`.
