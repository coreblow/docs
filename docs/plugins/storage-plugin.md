---
title: Plugin Storage & Path Jails
description: Scoped per-plugin KV storage, PathJail readOnlyRoots boundaries, atomic staging (~/.coreblow/tmp/<uuid>), and data isolation in CoreBlow.
---

# Plugin Storage & Path Jails

Plugins receive isolated persistent storage and filesystem helpers without unrestricted write access to the user's home directory or CoreBlow security files (`src/plugins/sandbox.ts`).

## Scoped Key-Value Store (`SandboxedAPI.store`)

Each initialized `PluginSandbox` exposes a dedicated per-plugin `store` (`get(key)`, `set(key, value)`, `delete(key)`) partitioned strictly by plugin ID so extensions never overwrite sibling plugin keys.

## Filesystem Boundary Enforcement (`PathJail`)

When a plugin declares `filesystem` capability:

- `PathJail.forPlugin(pluginId, pluginDataDir, workspaceDir)` restricts writes strictly to `pluginDataDir` while allowing reads only within configured `readOnlyRoots`.
- Calls to `readFile` / `writeFile` escaping allowed roots reject immediately with permission errors (`denied`) and append violation telemetry entries.

## Atomic Install Staging (`~/.coreblow/tmp/<uuid>`)

During CoreHub installs (`app-store-contract.ts`), downloaded archives unpack and verify SHA-256 digests in isolated temporary staging directories (`~/.coreblow/tmp/<uuid>`) before atomic promotion, leaving existing production files untouched if verification fails.

## Related Documentation

- [Plugin Permissions & Consent](/plugins/permissions)
- [CoreHub Trust Model](/corehub/trust-model)
- [Security Design Model](/design/security-model)
