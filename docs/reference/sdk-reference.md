---
title: SDK Reference (@coreblow/plugin-sdk)
description: Subpath architecture across 439 coreblow/plugin-sdk/* exports, channel/provider helpers, and True Zero Gap isolation in CoreBlow.
---

# SDK Reference (`@coreblow/plugin-sdk`)

`@coreblow/plugin-sdk` (`src/plugin-sdk/` and `packages/plugin-sdk/`) publishes **`439` modular subpath exports** (`coreblow/plugin-sdk/*`), allowing plugins to import narrowly scoped contracts and utilities without bundling unnecessary dependencies.

## Common Subpath Categories (`coreblow/plugin-sdk/*`)

| Subpath / Pattern | Responsibility |
| :--- | :--- |
| `coreblow/plugin-sdk/core` | Core `CoreBlowPluginApi`, logger, and config types |
| `coreblow/plugin-sdk/plugin-entry` | `definePluginEntry` helper and clean plugin initialization wrappers |
| `coreblow/plugin-sdk/channel-*` | Channel adapter contracts, pairing guards, and inbound/outbound pipelines |
| `coreblow/plugin-sdk/provider-*` | Inference provider interfaces, usage accounting, and streaming adapters |
| `coreblow/plugin-sdk/browser-runtime` | Browser configuration and runtime helper facades |
| `coreblow/plugin-sdk/<channel>` | Per-channel public helper facade (`discord`, `slack`, `telegram`, etc.) |

Inspect live subpath exports inside `package.json` `exports` or run `coreblow plugins doctor` to verify import boundary rules across all extensions.

## Related Documentation

- [Plugin SDK (`@coreblow/plugin-sdk`)](/plugins/sdk)
- [Types Reference](/reference/types-reference)
- [Extension API Reference](/reference/extension-api)
