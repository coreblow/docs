---
title: "Contributing, Governance & Coding Style"
description: "Contributor onboarding, TypeScript/docs coding style, branching rules, maintainer roles, CODEOWNERS boundaries, and community standards."
read_when:
  - Setting up a local source development checkout of coreblow
  - Checking TypeScript style rules, CODEOWNERS paths, and rebase workflow
---

# Contributing, Governance & Coding Style

Contributor onboarding, TypeScript/docs coding style, branching rules, maintainer roles, CODEOWNERS boundaries, and community standards.

## Contributing Guide

Thank you for helping improve **CoreBlow** (`CONTRIBUTING.md`). Keep contributions focused, tested, and aligned with CoreBlow's local-first architecture.

### What We Welcome

1. **Bug Fixes & Small Focused Improvements:** Open a concise pull request backed by targeted tests.
2. **New Features & Architecture Changes:** Open a [GitHub Discussion](https://github.com/coreblow/coreblow/discussions) first to align on design before writing large implementations.
3. **Not Accepted Without Prior Request:** Refactor-only PRs or test/CI-only churn targeting already tracked `main` issues.

### Pre-Submission Checklist (`pnpm check` & `pnpm test`)

1. Run static checks and builds (`pnpm build && pnpm check`).
2. Run scoped tests (`pnpm test:extension <id>` for extensions, or `pnpm test -- <path>`) and verify tests clean up timers, mocks, env vars, sockets, and temp dirs (`--isolate=false` safe).
3. Follow coding style guidelines cleanly: strict TypeScript ESM (never `@ts-nocheck` or `no-explicit-any`), American spelling, and zero hardcoded personal paths or competitor references.
4. Use `.github/pull_request_template.md` when submitting your PR.

## Contributor Onboarding

Welcome to contributing to **CoreBlow**! Follow this workflow to spin up a clean local development environment in `coreblow/coreblow`.

### 1. Prerequisites

- **`Node.js >= 22.12.0`** (`package.json` `engines.node`)
- **`pnpm`** (workspace package manager) and optional **`bun`** (`bun <file.ts>` for fast TypeScript scripts)
- **`prek`** pre-commit hooks (`prek install`, running verification including `pnpm check`)

### 2. Clone & Bootstrap

```bash
git clone https://github.com/coreblow/coreblow.git
cd coreblow
pnpm install
pnpm build
pnpm coreblow --help
```

### 3. Fast Local Feedback Loops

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

### 4. Before Opening a Pull Request

Review [Contributing Guide](/developer-guide/contributing-guide), [Branching Strategy](/developer-guide/contributing-guide), and [Code of Conduct](/developer-guide/contributing-guide), and check `.github/pull_request_template.md`.

## Code & Documentation Style Guide

Consistent conventions keep `coreblow/coreblow` and `docs.coreblow.com` easy to read, lint, and audit across every contributor and autonomous agent.

### TypeScript & Runtime Style

- **Strict ESM TypeScript:** Avoid `any`; prefer explicit types, `unknown`, or narrow adapters. Never bypass `no-explicit-any` or add `@ts-nocheck` / ad-hoc lint suppressions.
- **Keep Files Concise (`<= 700 LOC`):** Split coherent helpers rather than creating duplicate `"V2"` copies.
- **No Prototype Mutation:** Share behavior via explicit composition or inheritance.
- **Import Boundaries:** Extensions import core surfaces solely through `coreblow/plugin-sdk/<subpath>` and local `./api.ts` / `./runtime-api.ts` barrels.
- **Brand & Locale Consistency:** Use **CoreBlow** in headings/UI copy, `coreblow` in CLI/package/config identifiers, and **American English** spelling across comments, UI strings, and documentation.

### Documentation Style (`coreblow/docs`)

- **Internal Links:** Use root-relative paths without `.md` / `.mdx` extensions inside `docs/**/*.md` (e.g. `[Configuration](/user-guide/configuration)`), and append section anchors cleanly without em dashes or apostrophes in headings.
- **Alphabetical Pickers & Lists:** Order provider/channel/service lists alphabetically in docs and UI pickers unless explicitly illustrating runtime evaluation precedence.
- **Generic Privacy-Safe Examples:** Use obvious fake placeholders (`user@gateway-host`, `+15550001234`)—never commit real hostnames, local home paths, secrets, or third-party competitor names.

## Branching Strategy

CoreBlow enforces a **strict linear commit history** on `main` across `coreblow/coreblow` and all active public satellite repositories.

### Core Git Rules

- **No Merge Commits on `main`:** Agents and contributors must never create or push merge commits onto `main`. Rebase local work cleanly (`git pull --rebase origin main`) before pushing.
- **Scoped Staging (`scripts/committer`):** In the monorepo, create commits with `scripts/committer "<msg>" <file...>` rather than broad `git add -A` so unrelated files or temporary artifacts are never swept into a commit.
- **Concise Action-Oriented Messages:** Follow `<scope>: <action>` naming (for example `CLI: add verbose flag to send` or `docs(channels): ...`).
- **Keep Refactors Separate:** Never bundle unrelated cleanups into bug-fix or feature PRs; per `CONTRIBUTING.md`, refactor-only PRs require explicit maintainer request.

### Worktrees & Multi-Agent Discipline

Do not create/remove `git worktree` checkouts, manipulate `git stash` entries, or switch branches mid-task unless explicitly working on a dedicated feature branch workflow.

## Maintainer & Contributor Roles

CoreBlow keeps governance transparent across `coreblow/coreblow` and its active public satellite fleet.

### Roles & Responsibilities

| Role | Scope & Responsibilities |
| --- | --- |
| **Lead Maintainer** | Architecture stewardship (`Febrinanda` / `@febrinanda`), roadmap approvals, security boundary review, and signed OIDC release authorization |
| **Subsystem / Satellite Maintainers** | Ownership over core subsystems or satellite repositories (`corehub`, `corechat`, `corebar`, `corebox`, `corebench`, `trust`, `dolphin`, `docs`), package version alignment, and issue triage |
| **Contributors** | Verified bug fixes, test coverage, documentation improvements, and extensions submitted via linear PRs following `CONTRIBUTING.md` |

### Restricted `CODEOWNERS` Surfaces

Security-sensitive runtime boundaries covered by `CODEOWNERS` (authentication, pairing stores, sandbox enforcement, release workflows, and credentials) must not receive unrequested drive-by edits unless a listed owner explicitly asks for or reviews the change.

## Community Rules

CoreBlow community spaces are for building reliable, self-hosted AI systems with professional respect.

### Baseline

- Be constructive and specific.
- Do not post secrets, private keys, phone numbers, or live customer data.
- Keep support requests reproducible where possible.
- Use CoreBlow branding when discussing project-owned repositories.

## Code of Conduct

CoreBlow adopts the **Contributor Covenant Code of Conduct** (`CODE_OF_CONDUCT.md` in `coreblow/coreblow`) across all repositories, issues, pull requests, discussions, and community channels.

### Our Standards

Positive participation includes:

- Using welcoming, respectful, and inclusive language
- Giving and receiving constructive technical feedback gracefully
- Focusing on what is best for self-hosted users and the open-source ecosystem
- Protecting privacy—never posting personal phone numbers, live secrets, tokens, or unredacted user data

Unacceptable behaviors include harassment, intimidation, trolling, personal attacks, publishing private information without consent, or automated engagement spam.

### Scope & Reporting

These standards apply across all CoreBlow GitHub repositories (`github.com/coreblow`) and community spaces ([Community Rules](/developer-guide/contributing-guide)). Report violations confidentially to project maintainers via [Support Channels](/getting-started/support).

## Related Documentation

- [CI, Testing & Releases](/developer-guide/ci-testing-and-releases)
- [Developer Guide Overview](/developer-guide)
