---
title: Performance & Optimization Help
description: Practical checklist for reducing token usage, cutting TTFT latency, and keeping Gateway CPU/RAM lean
---

# Performance & Optimization Help

Fast checklist for improving agent responsiveness and minimizing token costs across active deployments.

## Quick Wins

1. **Trim Bootstrap Prompts:** Keep `SOUL.md`, `AGENTS.md`, and `TOOLS.md` crisp—every byte loads on normal turns unless `--light-context` is enabled on Cron jobs.
2. **Use Model Routing + Lighter Models for Routine Work:** Reserve flagship reasoning models for coding/planning while routing summaries and Cron notifications cleanly to fast, low-cost models.
3. **Enable Session Compaction:** Compact lengthy chats automatically or with `/compact` instead of replaying massive histories.
4. **Profile Real Numbers:** Run `coreblow doctor --net` and `corebench rtt` to measure network RTT separately from upstream model latency.

See [Performance Tuning](/start/performance-tuning), [Profiling](/diagnostics/profiling), and [Performance Debugging](/debug/performance-debug) for deep tuning steps.
