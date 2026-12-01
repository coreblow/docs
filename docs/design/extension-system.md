---
title: Extension System Design
description: Architectural separation of Core vs CoreHub extensions, bundled package naming, local barrel exports, and ExtensionTierPolicy in CoreBlow.
---

# Extension System Design

CoreBlow's extension architecture enables **`143` bundled extensions** alongside third-party storefront extensions to evolve independently while keeping the core Gateway binary fast and minimal.

## Canonical Package & Directory Invariants

- **Workspace directory**: `extensions/<id>` paired with npm package `@coreblow/<id>` (or approved suffix variants `-provider`, `-plugin`, `-speech`, `-sandbox`, `-media-understanding`).
- **Manifest alignment**: `coreblow.plugin.json:id` matches the directory ID, `coreblow.install.npmSpec` matches the package name, and `coreblow.channel.id` matches when registering a channel adapter.
- **Public SDK boundary**: Production modules import only `coreblow/plugin-sdk/*` (`439` subpath exports) plus local `./api.ts` and `./runtime-api.ts` barrels — never crossing package boundaries into core `src/**`.

## Core vs. CoreHub Tier Separation (`ExtensionTierPolicy`)

Kernel services (`provider-runtime`, `cory-memory`, `cory-skill-synthesizer`, `war-room-orchestrator`, `cory-knowledge-scribe`) operate offline with zero extension dependency, whereas CoreHub storefront packages activate on demand with SHA-256 verification and explicit operator consent.

## Related Documentation

- [Plugin System Design](/design/plugin-system)
- [Extension Concept](/concepts/extensions)
- [Extension Format Reference](/reference/extension-format)
