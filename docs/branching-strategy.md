---
title: Branching Strategy
description: Linear main history, strict no-merge-commit rules, rebase workflows, and scoped commits in CoreBlow
---

# Branching Strategy

CoreBlow enforces a **strict linear commit history** on `main` across `coreblow/coreblow` and all active public satellite repositories.

## Core Git Rules

- **No Merge Commits on `main`:** Agents and contributors must never create or push merge commits onto `main`. Rebase local work cleanly (`git pull --rebase origin main`) before pushing.
- **Scoped Staging (`scripts/committer`):** In the monorepo, create commits with `scripts/committer "<msg>" <file...>` rather than broad `git add -A` so unrelated files or temporary artifacts are never swept into a commit.
- **Concise Action-Oriented Messages:** Follow `<scope>: <action>` naming (for example `CLI: add verbose flag to send` or `docs(channels): ...`).
- **Keep Refactors Separate:** Never bundle unrelated cleanups into bug-fix or feature PRs; per `CONTRIBUTING.md`, refactor-only PRs require explicit maintainer request.

## Worktrees & Multi-Agent Discipline

Do not create/remove `git worktree` checkouts, manipulate `git stash` entries, or switch branches mid-task unless explicitly working on a dedicated feature branch workflow.

## Related Pages

- [Release Process](/release-process) — Tagged releases (`v*`), checksums, and provenance
- [Review Process](/review-process) — PR gates before merging to `main`
