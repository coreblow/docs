---
title: Performance Tuning
description: Optimize Gateway latency, context window compaction, Cory memory retrieval, inbound debouncing, and CoreBench RTT profiling
---

# Performance Tuning

Tune response speed (`TTFT` / `RTT`), token cost, and host memory footprint by optimizing model routing, context compaction, inbound channel debouncing, and Cory recall bounds.

## 1. Benchmark Baseline Latency (`corebench` & `doctor --net`)

Measure baseline Gateway and provider latency before tuning:

```bash
coreblow doctor --net
# Or run the full CoreBench suite:
corebench rtt --gateway http://127.0.0.1:18789
```

## 2. Control Context Growth & Compaction

- **Trim workspace bootstrap files (`SOUL.md`, `AGENTS.md`, `TOOLS.md`):** Large bootstrap prompts add token latency to every turn.
- **Keep `light-context` for background cron checks:** Pass `--light-context` on high-frequency `coreblow cron add` jobs so isolated turns skip unnecessary workspace files.
- **Compact long sessions cleanly:** Enable automatic context compaction (`agents.defaults.compaction`) or trigger `/compact` when sessions exceed optimal context size.

## 3. Coalesce Rapid Channel Messages

Configure `messages.inbound.debounceMs` (with per-channel overrides under `messages.inbound.byChannel`) so multi-bubble messages combine into a single model call rather than running redundant overlapping turns.

## 4. Enable `diagnostics.cacheTrace` Safely

Inspect prompt cache hit ratios with `diagnostics.cacheTrace` during tuning (`includeMessages`, `includePrompt`), and turn it off in steady-state production to reduce disk I/O.

## Related Pages

- [Profiling Guide](/diagnostics/profiling) — Latency percentile tracking & `corebench`
- [Performance Debugging](/debug/performance-debug) — Investigating slow turns & stuck sessions
- [Scaling Guide](/start/scaling-guide) — Concurrency, node offloading, and multi-instance sizing
