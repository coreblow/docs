---
title: "ADR-001: Monorepo & Split-Repo Architecture"
description: "Architectural Decision Record covering coreblow/coreblow monorepo organization and decoupled public satellite repositories"
read_when:
  - Reviewing architectural rationale for ADR-001: Monorepo & Split-Repo Architecture
---

# ADR-001: Monorepo & Split-Repo Architecture

## Status
Accepted

## Context
CoreBlow spans the Node.js 22+ Gateway microkernel (`src/`), Web Control UI (`ui/`), cross-platform Electron Desktop (`apps/desktop/`), native Android client (`apps/android/`), `143` bundled extensions (`extensions/*`), and companion distribution/security tools (`corehub`, `corechat`, `corebox`, `corebench`, `trust`, `dolphin`, `docs`).

## Decision
Keep the core runtime, Control UI, extensions, Desktop, Android, and shared protocol assets inside `coreblow/coreblow` as a `pnpm` workspace (`package.json`, `pnpm-workspace.yaml`), while decoupling independent release surfaces (`docs`, `corehub`, `corechat`, `corebar`, `corebox`, `corebench`, `trust`, `dolphin`, `coreblow.com`, `homebrew-tap`, `nix-coreblow`) into governed satellite repositories declared in `scripts/fleet/fleet-manifest.json`.

## Consequences

### Positive
- Atomic refactoring across Gateway, CLI, SDK subpaths, and bundled extensions inside one PR.
- Small, auditable release surfaces and supply-chain verification (`scripts/check-ecosystem-contracts.mjs`).

### Negative
- Requires automated cross-repo contract and version-sync checks across `scripts/fleet/`.
