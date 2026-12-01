---
title: Extension & Plugin Debugging
description: Troubleshoot configSchema warnings, SDK subpath resolution, dependency denylist blocks, and contained register failures in CoreBlow.
---

# Extension & Plugin Debugging

Diagnose failing plugin loads, rejected CoreHub installs, missing capability consents, and `configSchema` validation errors across CoreBlow extensions.

## CLI Diagnostic Commands

```bash
# Inspect loaded plugins, versions, and load errors
coreblow plugins list

# Verify coreblow.plugin.json schemas, dependencies, and SDK boundaries
coreblow plugins doctor

# Tail contained plugin execution errors live from the Gateway
coreblow logs --follow --level warn
```

## Common Failure Modes & Fixes

- **Activation blocked by `CapabilityConsentLedger`**: Run `coreblow plugins consent <pluginId> --grant <capabilities>` before activating third-party extensions declaring `network`, `filesystem`, `shell`, `credentials`, or `webhook`.
- **Dependency denylist violation (`dependency-denylist.ts`)**: Remove disallowed packages (such as `plain-crypto-js`) from `dependencies`, `optionalDependencies`, `peerDependencies`, `overrides`, and lockfiles.
- **SDK resolution failure (`workspace:*`)**: Replace `workspace:*` in plugin `dependencies` with standard npm ranges and keep `coreblow` in `peerDependencies` or `devDependencies`.
- **Async register error contained**: Check Gateway logs for `async register rejection contained` emitted by `containPluginExecution`.

## Related Documentation

- [Plugin Testing](/plugins/testing-plugin)
- [Plugins Overview](/plugins/index)
- [CoreHub Trust Model](/corehub/trust-model)
