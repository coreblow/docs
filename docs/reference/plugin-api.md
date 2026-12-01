---
title: Plugin API Reference
description: CoreBlowPluginApi entrypoints, ChatNativePluginView rendering, fault containment, and PluginSandbox contracts in src/plugins/.
---

# Plugin API Reference

Reference specification for CoreBlow's plugin host (`src/plugins/`) and public `CoreBlowPluginApi` interface.

## Entry Point Definition (`definePluginEntry`)

```ts
import { definePluginEntry } from "coreblow/plugin-sdk/plugin-entry";

export default definePluginEntry({
  id: "custom-bridge",
  name: "Custom Bridge",
  register(api) {
    api.logger.info("Custom Bridge registered cleanly.");
  },
});
```

## Sandbox, Consent & Containment Contracts

| Contract | Module | Responsibility |
| :--- | :--- | :--- |
| `containPluginExecution` | `src/plugins/loader.ts` | Isolates async setup/hook failures without crashing host Gateway |
| `CapabilityConsentLedger` | `src/plugins/app-store-runtime.ts` | Fail-closed capability gating until `coreblow plugins consent` |
| `PathJail` & `PluginSandbox` | `src/plugins/sandbox.ts` | Scoped KV store and filesystem path boundaries |
| `renderChatNativeView` | `src/plugins/chat-views/` | XSS-sanitized `markdownCard`, `cockpitHtmlSnippet`, and `structuredBlocks` |
| `validateCoreHubAppManifest` | `src/plugins/app-store-contract.ts` | 7-pillar manifest, SemVer, and SHA-256 verification |

## Related Documentation

- [SDK Reference](/reference/sdk-reference)
- [Types Reference](/reference/types-reference)
- [Plugin API Guide](/api/plugin-api)
