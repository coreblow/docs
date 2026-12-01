---
title: Plugin System Design
description: Internal loader pipeline, activation-planner, containPluginExecution isolation, perf-monitor metrics, and API facades in CoreBlow.
---

# Plugin System Design

CoreBlow's plugin host (`src/plugins/`) discovers, validates, orders, contains, and benchmarks extensions cleanly without allowing unverified code or blocking hooks to stall the Gateway event loop.

## Discovery, Planning & Activation (`loader.ts` & `activation-planner.ts`)

1. **Manifest discovery**: Scans bundled (`extensions/*`), configured workspace paths, and CoreHub-installed directories (`~/.coreblow/`) for `coreblow.plugin.json`.
2. **Schema & dependency vetting**: Validates `configSchema`, enforces `blockedInstallDependencyPackageNames` (`plain-crypto-js`), and verifies CoreHub capability consent (`CapabilityConsentLedger`).
3. **Activation planning & containment (`containPluginExecution`)**: Wraps `register()` and async hook handlers inside fault-containment boundaries so crashes record diagnostics without bringing down the Gateway.

## Observability & Performance Benchmarking (`perf-monitor.ts`)

`src/plugins/perf-monitor.ts` tracks discovery time, dependency resolution, `sandboxCreationTimeMs`, per-plugin heap estimates, and `p95`/`p99` hook execution latencies via `MetricAggregator` (`SystemPerfReport`).

## Related Documentation

- [Extension System Design](/design/extension-system)
- [Plugin Lifecycle](/plugins/lifecycle)
- [Extension Debugging](/debug/extension-debug)
