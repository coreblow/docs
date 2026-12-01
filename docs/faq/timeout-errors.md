---
title: Timeout Errors FAQ
description: Resolve stuck sessions, long-running shell exec timeouts, slow local LLMs, and webhook request timeouts
---

# Timeout Errors FAQ

## Problem
Agent runs abort with request timeouts, `stuck session` diagnostics, or Microsoft Teams / webhook timeout errors.

## Solution
1. **Background Long Commands:** When running builds or test suites via shell tools, launch long jobs in background mode (`process`) instead of blocking a synchronous foreground step.
2. **Stuck Session Threshold (`stuckSessionWarnMs`):** Defaults to `120000` ms (`2` minutes). For heavy local LLMs (slow CPU/offloaded inference), increase agent/cron `--timeout-seconds` (`coreblow cron add --timeout-seconds 600`) cleanly.
3. **Webhook Limits:** Webhook receivers (such as `msteams` `30s` request timeout in `extensions/msteams/src/webhook-timeouts.ts`) expect fast HTTP `200`/`202` acknowledgement while agent work runs asynchronously inside Gateway queues.

## Prevention
Run `coreblow doctor --net` and `corebench rtt` periodically to separate transport network latency from model inference time.

## Related Pages
- [Performance Debugging](/debug/performance-debug) — Inspecting stuck sessions and busy lanes
- [Profiling](/diagnostics/profiling) — Benchmarking RTT and TTFT
