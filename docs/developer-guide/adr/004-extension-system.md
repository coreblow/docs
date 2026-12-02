---
title: "ADR-004: Modular Extension & Subpath SDK Boundaries"
description: "Architectural Decision Record enforcing declarative extension manifests and coreblow/plugin-sdk/* import boundaries"
read_when:
  - Reviewing architectural rationale for ADR-004: Modular Extension & Subpath SDK Boundaries
---

# ADR-004: Modular Extension & Subpath SDK Boundaries

## Status
Accepted

## Context
Bundled extensions (`143` packages under `extensions/*`) and external CoreHub packages need stable APIs without creating circular bundle imports into internal core `src/**` files or breaking standalone `npm install --omit=dev`.

## Decision
Require every extension to expose a declarative `coreblow.plugin.json` manifest, place runtime dependencies in its own `package.json`, forbid `workspace:*` in `dependencies`, and restrict production imports strictly to the `439` documented `coreblow/plugin-sdk/*` subpaths and local `./api.ts` / `./runtime-api.ts` barrels.

## Consequences

### Positive
- Standalone plugin installations resolve cleanly without shipping monorepo TypeScript internals.
- Lazy loading via `activation` triggers keeps cold-start Gateway memory lean.

### Negative
- CI static boundary checks (`pnpm check`) reject ad-hoc deep relative imports across packages.
