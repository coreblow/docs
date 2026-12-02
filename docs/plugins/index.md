---
title: Plugins Overview
description: Modular CoreBlow plugins and 143 bundled extensions — coreblow.plugin.json contracts, CoreHub verification, fault containment, and CLI lifecycle.
---

# Plugins Overview

CoreBlow ships **`143` bundled extensions** under `extensions/*` alongside a public `@coreblow/plugin-sdk` allowing third-party developers to extend channels, providers, search engines, tools, hooks, and UI views safely.

## Managing Plugins from the CLI

Inspect, install, consent, and audit plugins cleanly via `coreblow plugins`:

```bash
# List discovered bundled and installed plugins
coreblow plugins list

# Inspect configSchema health, SDK wiring, and dependency compliance
coreblow plugins doctor

# Grant declared capability consent before activating CoreHub apps
coreblow plugins consent <pluginId> --grant network
```

## Architectural Safeguards

- **Canonical Manifest (`coreblow.plugin.json`)**: All `143` bundled extensions maintain zero `configSchema` warnings at Gateway startup.
- **Fault Containment (`containPluginExecution`)**: Plugin async registration errors and hook failures isolate to the offending extension without taking down Gateway traffic or sibling plugins.
- **Supply-Chain & Integrity Checks**: CoreHub installs verify SHA-256 checksums in `~/.coreblow/tmp/<uuid>`, enforce `blockedInstallDependencyPackageNames` (`plain-crypto-js`), and require explicit capability consent.

## Related Documentation

- [Plugin SDK (`@coreblow/plugin-sdk`)](/plugins/sdk)
- [Plugin Development Guide](/plugin-development)
- [Extension Architecture](/user-guide/mcp-and-plugins)
