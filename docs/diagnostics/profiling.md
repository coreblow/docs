---
title: Profiling & Benchmarking
description: Measure TTFT, WebSocket RTT latency percentiles, and agent reliability with coreblow doctor --net and CoreBench
---

# Profiling & Benchmarking

CoreBlow pairs lightweight built-in latency probing (`coreblow doctor --net`) with the dedicated **`corebench`** satellite repository (`coreblow/corebench`) for full-stack throughput profiling and regression comparison.

## 1. Quick Gateway Network Probe (`coreblow doctor --net`)

```bash
coreblow doctor --net
coreblow doctor --net --json
```

Measures local or tunneled Gateway WebSocket/HTTP latency samples (`probeGatewayLatency` / `calculateLatencyStats`) without issuing paid LLM completions.

## 2. Full-Stack Benchmarking & RTT Profiling (`corebench`)

From `scripts/fleet/fleet-manifest.json`, the [`coreblow/corebench`](https://github.com/coreblow/corebench) companion provides:

- **`corebench rtt`** (`rtt:probe`): Measures streaming Time-To-First-Token (TTFT), round-trip latency percentiles (`p50` / `p95` / `p99`), and throughput stability across Gateway versions.
- **`corebench compare`**: Flags latency or error-rate regressions against baseline thresholds.
- **`corebench eval`**: Runs 32 behavioral agent evaluations across `tool-calling`, `coding-verification`, `memory-recall`, and `safety-resistance`.

## Related Pages

- [Performance Tuning](/start/performance-tuning) — Optimizing context and debouncing
- [Performance Debugging](/debug/performance-debug) — Finding bottlenecks in slow runs
- [Ecosystem & Satellite Fleet](/ecosystem-fleet) — Overview of `corebench`
