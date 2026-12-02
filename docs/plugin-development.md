---
title: Plugin Development Guide
description: Build CoreBlow plugins using coreblow.plugin.json, @coreblow/plugin-sdk (439 subpath exports), True Zero Gap import boundaries, and CoreHub trust checks.
---

# Plugin Development Guide

Build and package CoreBlow plugins and workspace extensions (`extensions/*`) that add messaging channels, inference providers, MCP bridges, agent tools, HTTP routes, WebSocket RPC methods, lifecycle hooks, and interactive chat views.

## Package & Manifest Contract (`coreblow.plugin.json`)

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

## True Zero Gap Isolation & `@coreblow/plugin-sdk` (`439` Subpath Exports)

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

## Runtime Containment, Boundaries & Chat Views

- **Fault containment (`containPluginExecution`)**: Async initialization and hook exceptions isolate per plugin rather than crashing the host Gateway.
- **Permission & Path Jails (`PluginSandbox` / `CapabilityConsentLedger`)**: Enforce declared capabilities (`network`, `filesystem`, `shell`, `credentials`, `webhook`) and explicit filesystem path boundaries (`src/plugins/sandbox.ts`).
- **Chat-native UI rendering**: Emit sanitized cards across `markdownCard` (`markdown_card`), `cockpitHtmlSnippet` (`cockpit_html`), and structured `channel_blocks` (`sanitizeChatViewText` blocks `<script>`, `javascript:`, and inline event handlers).

## Related Documentation

- [Plugin SDK Overview](/plugins/sdk)
- [Plugin System Design](/user-guide/mcp-and-plugins)
- [CoreHub Trust Model](/corehub/trust-model)
