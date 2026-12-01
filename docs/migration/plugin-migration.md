---
title: Plugin Migration
description: Migrate legacy plugins, custom tools, and CoreHub packages cleanly across CoreBlow API versions
---

# Plugin Migration

CoreBlow treats third-party extensions and tools cleanly as **plugins** distributed via **CoreHub** (`coreblow/corehub`, `https://coreblow.com/corehub`) or npm packages with declarative manifests (`coreblow.plugin.json`).

## Migrating to Current Plugin Contracts

1. **Inspect Existing Plugins:**
   ```bash
   coreblow plugins list
   coreblow plugins doctor
   ```
2. **Align Package Metadata (`package.json` + `coreblow.plugin.json`):** Ensure `id` matches across manifest, channel IDs (if any), and package `coreblow.install.npmSpec`.
3. **Verify Runtime Resolution Without `workspace:*`:** Test installing cleanly via `npm install --omit=dev` or `coreblow plugins install <spec>` against a standalone Gateway binary.

## Migrating External Agent Skills (`coreblow migrate`)

Import skills and compatible presets from external local coding assistants (such as Codex) using CoreBlow's built-in migration CLI (`src/commands/migrate.ts`):

```bash
coreblow migrate list
coreblow migrate plan --provider codex
coreblow migrate apply --provider codex --yes
```

## Related Pages

- [CLI: plugins](/cli/plugins) — Installing and inspecting plugins
- [Plugin System Design](/design/plugin-system) — Plugin lifecycle & slots
