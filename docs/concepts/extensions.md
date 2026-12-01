---
title: Extensions Concept
description: How CoreBlow organizes 143 bundled workspace extensions under extensions/* alongside external CoreHub installs.
---

# Extensions Concept

Every built-in channel, model adapter, speech backend, web search integration, and protocol bridge (including `a2a`, `acp`, `open-prose`, and `diffs`) is structured as a self-contained **workspace extension** under `extensions/*` (`143` bundled extensions tracked in `docs/_generated/surface-snapshot.json`).

## Why Workspace Extensions Are Decoupled

- **Self-contained dependency manifests**: Plugin-specific libraries live inside `extensions/<id>/package.json` (`dependencies`) so the root CoreBlow runtime remains lean and standalone installs (`npm install --omit=dev`) work cleanly.
- **Runtime SDK resolution**: Extensions bind to CoreBlow via `coreblow` in `peerDependencies` / `devDependencies`, resolved dynamically to `@coreblow/plugin-sdk` at runtime.
- **Explicit capability boundary**: Extensions cannot touch private microkernel state unless routed through governed SDK facades (`coreblow/plugin-sdk/*`).

## Adding or Inspecting Extensions

```bash
# Inspect all discovered bundled and workspace extensions
coreblow plugins list --json

# Run manifest, schema, and SDK health diagnostics
coreblow plugins doctor
```

## Related Documentation

- [Extension System Design](/design/extension-system)
- [Extension API Reference](/reference/extension-api)
- [Tutorial: Your First Extension](/start/first-extension)
