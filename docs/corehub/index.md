---
title: CoreHub App Store & Catalog
description: Two-tier CoreBlow extensibility (Tier A Plugins vs Tier B SKILL.md V2), 7-pillar App Store runtime, SHA-256 verification, consent ledger, and rollback.
---

# CoreHub

CoreHub is the CoreBlow directory for skills, plugins, providers, channels, review metadata, and compatibility information.

Public surfaces:

| Surface | URL |
| --- | --- |
| Web directory | `https://coreblow.com/corehub` |
| Registry API v1 | `https://coreblow.com/corehub/api/v1` |
| Catalog JSON | `https://coreblow.com/corehub/catalog.json` |
| CoreHub repository | `https://github.com/coreblow/corehub` |

## What CoreHub Publishes

CoreHub entries describe installable or discoverable CoreBlow ecosystem packages:

| Kind | Purpose |
| --- | --- |
| `skill` | Reusable agent instructions and local helper files. |
| `plugin` | Code plugins and compatibility fixtures. |
| `provider` | Model or service provider integrations. |
| `channel` | Messaging or communication channel integrations. |

## Current Scope

The current CoreHub release is the registry foundation:

- Static catalog validation.
- Deterministic search.
- Public web directory.
- Read-only Registry API v1.
- CLI reads through `--registry`.
- Package-compatible aliases for legacy package command habits.
- Publisher identity records for catalog ownership.
- Publisher-owned version and artifact manifest metadata.
- Storage-backed signed download redirects.
- Admin policy audit and trust verification runbook.
- Trust model documentation for verification and moderation behavior.
- Publishing roadmap documentation for future write-side registry flows.

Write-side publishing, moderation workflows, and install analytics are planned follow-up surfaces.

## Two-Tier Extensibility: Tier A Plugins vs. Tier B `SKILL.md` V2

CoreBlow separates third-party capabilities strictly from native kernel microkernel services (`ExtensionTierPolicy`):

- **Tier A — Code Extensions & Plugins (`extensions/*`, `coreblow.plugin.json`)**: Isolated npm-packaged plugins resolved across `439` `@coreblow/plugin-sdk` subpath exports (`coreblow/plugin-sdk/*`), validated by the CoreHub **7-pillar App Store contract** (`manifest schema`, `SHA-256 integrity`, `atomic staging`, `consent ledger`, `dependency denylist`, `rollback`, `hot-reload lifecycle`).
- **Tier B — Cognitive Skills (`SKILL.md` V2)**: Zero-dependency procedural workflows (`53` bundled skills in `./skills/` plus user/EvoLoop learned skills) governed by TypeScript AST security scanning (`auditSkillSecurity`) and Bayesian Wilson scoring (`z = 1.28`).

## Learn More

- [Quickstart](/corehub/quickstart)
- [CLI](/corehub/cli)
- [Publisher Identity](/corehub/publisher-identity)
- [Versions](/corehub/versions-and-artifacts)
- [Downloads](/corehub/downloads)
- [Admin Runbook](/corehub/admin-runbook)
- [Trust Model](/corehub/trust-model)
- [Publishing](/corehub/publishing-roadmap)
- [Registry API](/corehub/api)
