---
title: Troubleshooting Hub
description: Decision tree and diagnostic commands for fixing Gateway, channel, model, sandbox, and client issues quickly
---

# Troubleshooting Hub

Start here when any part of CoreBlow is not behaving as expected.

## Rapid Triage Commands

```bash
coreblow doctor
coreblow doctor --net
coreblow health --json
coreblow channels status --probe
coreblow models status --probe
coreblow security audit --json
```

## Jump to Area Guides

- **Installation & Daemon Startup:** [Overview Debugging](/debug/overview-debug) · [Common Errors](/help/common-errors) · [Docker Issues FAQ](/faq/docker-issues)
- **Messaging Channels & Pairing:** [Channel Debugging](/debug/channel-debug) · [Channel Issues FAQ](/faq/channel-issues)
- **Models & API Credentials:** [Provider Debugging](/debug/provider-debug) · [API Key Errors FAQ](/faq/api-key-errors) · [Rate Limit Errors FAQ](/faq/rate-limit-errors)
- **Cory Memory & Search:** [Memory Debugging](/debug/memory-debug) · [Memory Issues FAQ](/faq/memory-issues)
- **Extensions & Plugins:** [Extension Debugging](/debug/extension-debug) · [CLI: plugins](/cli/plugins)
- **Latency & Timeouts:** [Performance Debugging](/debug/performance-debug) · [Timeout Errors FAQ](/faq/timeout-errors)

Need human help? Check [Support Channels](/support-channels) or review the [Issue Triage Guide](/issue-triage) before filing a bug report.
