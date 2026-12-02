---
title: Plugin Lifecycle & Containment
description: Discovery, configSchema validation, activation planning, containPluginExecution isolation, and reverse-order shutdown in CoreBlow.
---

# Plugin Lifecycle & Containment

CoreBlow manages plugins deterministically through explicit discovery, schema validation, activation planning, fault containment, and clean shutdown (`src/plugins/loader.ts`, `activation-planner.ts`, `api-lifecycle.ts`).

## Execution Lifecycle Stages

1. **Discovery & Compatibility Check**: Locates bundled (`extensions/*`) and user-installed plugins, verifying `coreblow.plugin.json` and `minGatewayVersion`.
2. **Consent & Dependency Audit**: Verifies `CapabilityConsentLedger` approvals and blocks denylisted dependencies (`plain-crypto-js`).
3. **Contained Activation (`containPluginExecution`)**: Executes plugin `register(api)` hooks inside fault-isolated async boundaries — errors mark the affected plugin cleanly without aborting Gateway startup.
4. **Hot Reload & Rollback**: Storefront apps marked `hotReloadSafe: true` can activate or roll back cleanly (`CoreHubAppStoreRuntime`), while background services registered by plugins drain gracefully on `gateway.stop()`.

## Inspecting Lifecycle State

```bash
coreblow plugins list
coreblow plugins doctor
```

Check `loadTimeMs`, `activateTimeMs`, and hook latencies dynamically via `src/plugins/perf-monitor.ts` telemetry.

## Related Documentation

- [Plugin System Design](/user-guide/mcp-and-plugins)
- [CoreHub Trust Model](/corehub/trust-model)
- [Plugin Permissions](/plugins/permissions)
