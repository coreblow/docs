---
title: "Plugin Authoring Overview & Architecture"
description: "Build CoreBlow extensions (extensions/*) with canonical coreblow.plugin.json manifests, JSON Schema validation, and Tier A containment."
read_when:
  - Creating a new channel, provider, tool, or Gateway plugin for CoreBlow
  - Structuring package.json and coreblow.plugin.json manifests
---

# Plugin Authoring Overview & Architecture

Build CoreBlow extensions (extensions/*) with canonical coreblow.plugin.json manifests, JSON Schema validation, and Tier A containment.

## Plugin Development Guide

Build and package CoreBlow plugins and workspace extensions (`extensions/*`) that add messaging channels, inference providers, MCP bridges, agent tools, HTTP routes, WebSocket RPC methods, lifecycle hooks, and interactive chat views.

### Package & Manifest Contract (`coreblow.plugin.json`)

Every CoreBlow plugin declares a canonical `coreblow.plugin.json` manifest (never `manifest.json`) alongside a workspace `package.json`:

```json
{
  "id": "my-extension",
  "name": "My Extension",
  "version": "1.0.0",
  "minGatewayVersion": "2.6.0",
  "capabilities": ["network"],
  "configSchema": {
    "type": "object",
    "additionalProperties": false,
    "properties": {
      "enabled": { "type": "boolean" }
    }
  }
}
```

- **Bundled naming invariant**: Workspace plugins align `coreblow.plugin.json:id`, `extensions/<id>`, and npm name `@coreblow/<id>` (with `coreblow.install.npmSpec` equal to package name).
- **Runtime vs. SDK dependencies**: Place runtime libraries in `dependencies`; list `coreblow` strictly in `peerDependencies` or `devDependencies` (never `workspace:*` in `dependencies`) so `npm install --omit=dev` succeeds cleanly.

### True Zero Gap Isolation & `@coreblow/plugin-sdk` (`439` Subpath Exports)

Extension production files resolve CoreBlow helpers exclusively through the `439` versioned public subpath exports (`coreblow/plugin-sdk/*`) plus local `./api.ts` and `./runtime-api.ts` barrels — never importing core `src/**`, `src/plugin-sdk-internal/**`, or another extension's `src/**` directly:

```ts
import type { CoreBlowPluginApi } from "coreblow/plugin-sdk/core";

export default function register(api: CoreBlowPluginApi) {
  api.registerCommand({
    name: "ping-plugin",
    description: "Verify plugin runtime responsiveness.",
    handler: async () => ({ text: "Plugin active." }),
  });
}
```

### Runtime Containment, Boundaries & Chat Views

- **Fault containment (`containPluginExecution`)**: Async initialization and hook exceptions isolate per plugin rather than crashing the host Gateway.
- **Permission & Path Jails (`PluginSandbox` / `CapabilityConsentLedger`)**: Enforce declared capabilities (`network`, `filesystem`, `shell`, `credentials`, `webhook`) and explicit filesystem path boundaries (`src/plugins/sandbox.ts`).
- **Chat-native UI rendering**: Emit sanitized cards across `markdownCard` (`markdown_card`), `cockpitHtmlSnippet` (`cockpit_html`), and structured `channel_blocks` (`sanitizeChatViewText` blocks `<script>`, `javascript:`, and inline event handlers).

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

- [Plugin SDK & 439 Subpaths](/developer-guide/plugins/sdk-and-subpaths)
- [Plugin Hooks & Events](/developer-guide/plugins/hooks-and-events)
