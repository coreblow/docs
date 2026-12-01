---
title: Performance Debugging
description: Diagnose slow model TTFB, stuck sessions (stuckSessionWarnMs), heartbeat skips, and high memory usage
---

# Performance Debugging

Track down slow agent responses, queue backlogs, or unexpectedly high CPU/RAM usage inside the Gateway.

## 1. Detect Stuck Sessions & Busy Lanes

CoreBlow monitors long-running processing turns via `diagnostics.stuckSessionWarnMs` (default `120000` ms / `2` minutes in `src/logging/diagnostic.ts`).

- Enable `diagnostics.enabled: true` and tail `coreblow logs --follow` for `stuck session` warnings or `heartbeat` lane skip events (`HEARTBEAT_SKIP_LANES_BUSY`, `HEARTBEAT_SKIP_CRON_IN_PROGRESS`).
- List active flows and background tasks to see if runaway subagents or cron jobs are saturating lanes:
  ```bash
  coreblow flows list --status running
  coreblow cron list
  ```

## 2. Measure Provider vs. Gateway Overhead

```bash
coreblow doctor --net
corebench rtt --gateway http://127.0.0.1:18789
```

- High `doctor --net` RTT points to local TLS/DNS/proxy bottlenecks.
- Low `doctor --net` RTT paired with slow total response time points to upstream model inference or oversized tool outputs bloating context windows.

## 3. Check File Caps & Media Limits

Verify `logging.maxFileBytes` caps and inspect `~/.coreblow/media/` if temporary downloads accumulate from high-volume media channels.

## Related Pages

- [Performance Tuning](/start/performance-tuning) — Context trimming, debouncing, and cacheTrace
- [Profiling](/diagnostics/profiling) — CoreBench throughput and percentile benchmarks
