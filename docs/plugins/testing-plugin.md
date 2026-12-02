---
title: Plugin Testing & Performance Benchmarks
description: Test CoreBlow extensions with Vitest, validate SDK boundaries cleanly, and inspect perf-monitor.ts discovery and hook p95/p99 latencies.
---

# Plugin Testing & Performance Benchmarks

Validate plugin tools, hook pipelines, containment behavior, and latency budgets locally using Vitest and `PluginPerfMonitor` (`src/plugins/perf-monitor.ts`).

## Unit & Contract Testing

Colocate `*.test.ts` suites next to your extension source (`extensions/<id>/index.test.ts`), testing registration callbacks against mock `CoreBlowPluginApi` stubs without needing a live Gateway socket:

```bash
# Run scoped Vitest tests for an extension
pnpm test -- extensions/my-extension/
```

Ensure tests clean up timers, temporary directories, mocks, and module state cleanly so `--isolate=false` runs stay deterministic.

## Performance Benchmarking (`src/plugins/perf-monitor.ts`)

`PluginPerfMonitor` measures per-plugin `loadTimeMs`, `activateTimeMs`, `hookExecutions`, `avgHookLatencyMs`, memory estimates, and `p95`/`p99` pipeline latencies via `MetricAggregator`, helping plugin authors catch slow synchronous setup hooks before release.

## SDK & Schema Verification

Run `coreblow plugins doctor` to verify `coreblow.plugin.json` validation (`0` `configSchema` warnings), `blockedInstallDependencyPackageNames` checks, and `@coreblow/plugin-sdk` subpath resolution.

## Related Documentation

- [Plugin Lifecycle & Containment](/plugins/lifecycle)
- [Extension & Plugin Debugging](/getting-started/troubleshooting)
- [Plugin SDK (`@coreblow/plugin-sdk`)](/plugins/sdk)
