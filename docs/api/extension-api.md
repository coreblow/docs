---
title: Extension API
description: Workspace extensions under extensions/*, public Plugin SDK entry points, tier policies, and CoreHub app store integration.
---

# Extension API

CoreBlow extensions live in workspace packages under `extensions/*` (`@coreblow/<id>`) and extend the Gateway with messaging channels, LLM providers, A2A federation, speech engines, memory backends, and MCP bridges.

## Public SDK Surface & Import Boundaries

Extension production code must treat the versioned SDK exports (`coreblow/plugin-sdk/*`) plus local `api.ts` and `runtime-api.ts` barrels as its stable contract:

- Manifest descriptor: `coreblow.plugin.json` defining `id`, optional `channel.id`, configuration schema, and declared capabilities.
- Install contract: runtime npm dependencies belong in the extension `package.json` (`dependencies`); keep `coreblow` in `peerDependencies` or `devDependencies` so standalone installs (`npm install --omit=dev`) resolve `coreblow/plugin-sdk` via runtime aliasing without broken `workspace:*` references.

## Registering Gateway Methods & HTTP Routes

Extensions can register custom WebSocket RPC methods, HTTP handlers, background services, CLI subcommands, and agent tools through the SDK registration API:

```ts
export default function register(api: CoreBlowPluginApi) {
  api.registerHttpRoute({
    path: "/.well-known/agent.json",
    auth: "gateway",
    match: "exact",
    handler: handleAgentCard,
  });
}
```

Gateway HTTP dispatch evaluates plugin routes after core `/api/corehub/*`, `/hooks/*`, `/v1/*`, and `/tools/invoke` stages and enforces `auth` (`"gateway"` or explicit `"plugin"` handlers) uniformly.

## Core vs. CoreHub Tier Policy

`ExtensionTierPolicy` distinguishes bundled kernel capabilities from on-demand CoreHub storefront apps. Installing or activating an on-demand storefront package flows through `/api/corehub/storefront`, `/api/corehub/install`, `/api/corehub/consent`, and `/api/corehub/activate` with explicit rollback support.

## Related Documentation

- [Plugin API](/api/plugin-api)
- [Provider API](/api/provider-api)
- [Extension Manager](/user-guide/web-control-ui)
