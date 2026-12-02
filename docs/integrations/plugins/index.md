---
title: "Plugins & CoreHub Catalog Overview"
description: "Discover, install, consent, and manage CoreBlow plugins and CoreHub App Store packages safely."
read_when:
  - Browsing https://coreblow.com/corehub and installing verified plugins
  - Understanding Tier A plugins vs Tier B skills for operators
---

# Plugins & CoreHub Catalog Overview

Discover, install, consent, and manage CoreBlow plugins and CoreHub App Store packages safely.

## CoreHub App Store & Catalog

CoreHub is the CoreBlow directory for skills, plugins, providers, channels, review metadata, and compatibility information.

Public surfaces:

| Surface | URL |
| --- | --- |
| Web directory | `https://coreblow.com/corehub` |
| Registry API v1 | `https://coreblow.com/corehub/api/v1` |
| Catalog JSON | `https://coreblow.com/corehub/catalog.json` |
| CoreHub repository | `https://github.com/coreblow/corehub` |

### What CoreHub Publishes

CoreHub entries describe installable or discoverable CoreBlow ecosystem packages:

| Kind | Purpose |
| --- | --- |
| `skill` | Reusable agent instructions and local helper files. |
| `plugin` | Code plugins and compatibility fixtures. |
| `provider` | Model or service provider integrations. |
| `channel` | Messaging or communication channel integrations. |

### Current Scope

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

### Two-Tier Extensibility: Tier A Plugins vs. Tier B `SKILL.md` V2

CoreBlow separates third-party capabilities strictly from native kernel microkernel services (`ExtensionTierPolicy`):

- **Tier A — Code Extensions & Plugins (`extensions/*`, `coreblow.plugin.json`)**: Isolated npm-packaged plugins resolved across `439` `@coreblow/plugin-sdk` subpath exports (`coreblow/plugin-sdk/*`), validated by the CoreHub **7-pillar App Store contract** (`manifest schema`, `SHA-256 integrity`, `atomic staging`, `consent ledger`, `dependency denylist`, `rollback`, `hot-reload lifecycle`).
- **Tier B — Cognitive Skills (`SKILL.md` V2)**: Zero-dependency procedural workflows (`53` bundled skills in `./skills/` plus user/EvoLoop learned skills) governed by TypeScript AST security scanning (`auditSkillSecurity`) and Bayesian Wilson scoring (`z = 1.28`).

### Learn More

- [Quickstart](/integrations/plugins/corehub-cli-and-catalog)
- [CLI](/integrations/plugins/corehub-cli-and-catalog)
- [Publisher Identity](/developer-guide/plugins/testing-and-publishing)
- [Versions](/integrations/plugins/corehub-trust-and-artifacts)
- [Downloads](/integrations/plugins/corehub-trust-and-artifacts)
- [Admin Runbook](/developer-guide/plugins/testing-and-publishing)
- [Trust Model](/integrations/plugins/corehub-trust-and-artifacts)
- [Publishing](/developer-guide/plugins/testing-and-publishing)
- [Registry API](/reference/api/channels-plugins-tools-providers)

## Plugins Overview

CoreBlow ships **`143` bundled extensions** under `extensions/*` alongside a public `@coreblow/plugin-sdk` allowing third-party developers to extend channels, providers, search engines, tools, hooks, and UI views safely.

### Managing Plugins from the CLI

Inspect, install, consent, and audit plugins cleanly via `coreblow plugins`:

```bash
# List discovered bundled and installed plugins
coreblow plugins list

# Inspect configSchema health, SDK wiring, and dependency compliance
coreblow plugins doctor

# Grant declared capability consent before activating CoreHub apps
coreblow plugins consent <pluginId> --grant network
```

### Architectural Safeguards

- **Canonical Manifest (`coreblow.plugin.json`)**: All `143` bundled extensions maintain zero `configSchema` warnings at Gateway startup.
- **Fault Containment (`containPluginExecution`)**: Plugin async registration errors and hook failures isolate to the offending extension without taking down Gateway traffic or sibling plugins.
- **Supply-Chain & Integrity Checks**: CoreHub installs verify SHA-256 checksums in `~/.coreblow/tmp/<uuid>`, enforce `blockedInstallDependencyPackageNames` (`plain-crypto-js`), and require explicit capability consent.

## Related Documentation

- [CoreHub CLI & Catalog](/integrations/plugins/corehub-cli-and-catalog)
- [CoreHub Trust & Artifacts](/integrations/plugins/corehub-trust-and-artifacts)
- [Plugin Development Guide](/developer-guide/plugins/overview)
