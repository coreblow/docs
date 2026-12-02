---
title: Plugin, Extension, and SDK Migrations (coreblow/plugin-sdk/*)
description: Align extensions with coreblow.plugin.json manifests, migrate across 439 modular coreblow/plugin-sdk/* subpaths without workspace:* deps, and import external Codex skills via coreblow migrate.
read_when:
  - Upgrading workspace extensions or third-party CoreHub plugins to current contracts
  - Replacing deep ../../src/ imports with narrow coreblow/plugin-sdk/* subpaths
  - Importing external assistant skills via coreblow migrate
---

# Plugin, Extension, and SDK Migrations

CoreBlow standardizes third-party extensions as **plugins** distributed via **CoreHub** (`coreblow/corehub`, `https://coreblow.com/corehub`) or npm packages backed by explicit manifests and narrow SDK entry points.

## 1. Adopting the 439 `coreblow/plugin-sdk/*` Subpaths

Keep extension bundles tree-shakable and decoupled from internal monorepo files:

1. **Replace internal relative imports**: Swap `../../src/...` or `src/plugin-sdk-internal/...` paths for documented subpaths (`coreblow/plugin-sdk/core`, `coreblow/plugin-sdk/account-resolution`, `coreblow/plugin-sdk/setup`, `coreblow/plugin-sdk/runtime-api`).
2. **Avoid self-imports inside extensions**: Inside an extension package, do not import `coreblow/plugin-sdk/<own-id>` from production files; route internal calls through a local `./api.ts` or `./runtime-api.ts` barrel instead.
3. **Isolate lazy dynamic imports**: Do not mix static `import ... from "x"` and dynamic `await import("x")` on the same module in production paths — move lazy loaders into dedicated `*.runtime.ts` boundary modules.

## 2. Manifest & Package Dependency Hygiene

- Keep canonical plugin ID aligned across `coreblow.plugin.json:id`, directory name `extensions/<id>`, package name `@coreblow/<id>`, `coreblow.install.npmSpec`, and declarative JSON Schema `configSchema`.
- Keep extension runtime dependencies inside the extension's own `package.json` `dependencies` — **never put `workspace:*` in `dependencies`** (which breaks standalone `npm install --omit=dev`). Place `coreblow` in `devDependencies` or `peerDependencies`.
- Validate contracts cleanly:

```bash
coreblow plugins list
coreblow plugins doctor
node scripts/check-ecosystem-contracts.mjs --local-only
pnpm check
```

## 3. Importing External Agent Skills (`coreblow migrate`)

Preview and import compatible external assistant presets/skills cleanly (`src/commands/migrate.ts`):

```bash
coreblow migrate list
coreblow migrate plan --provider codex
coreblow migrate apply --provider codex --yes
```

## Related Documentation

- [MCP Bridge & Plugin Architecture](/user-guide/mcp-and-plugins)
- [SDK Reference](/reference/api/cli-and-sdk)
- [CoreHub Trust Model](/integrations/plugins/corehub-trust-and-artifacts)
