---
title: Debugging Overview
description: Step-by-step triage workflow across coreblow doctor, health probes, gateway logs, channel diagnostics, and net checks
---

# Debugging Overview

When something misbehaves in CoreBlow—whether a channel fails to connect, a model request stalls, or Desktop cannot reach the Gateway—follow this four-step triage sequence.

## Step 1: Run `coreblow doctor`

```bash
coreblow doctor
coreblow doctor --net
```

`coreblow doctor` validates config schema integrity, UI protocol freshness, startup channel maintenance, and state directory permissions; `--net` probes Gateway WebSocket/HTTP round-trip latency (`runDoctorNetProbe`).

## Step 2: Check Gateway & Channel Status

```bash
coreblow health --json
coreblow channels status --probe
coreblow logs --follow
```

Look specifically at `status` (`online | pairing | offline | error`), `loopProtection`, and whether any channel tokens failed SecretRef resolution.

## Step 3: Run Security & Config Validation

```bash
coreblow config validate --json
coreblow security audit --json
```

## Step 4: Inspect Specific Subsystems

- **Provider / auth issues:** [Provider Debugging](/debug/provider-debug) & [API Key Errors FAQ](/faq/api-key-errors)
- **Channel webhooks / pairing:** [Channel Debugging](/debug/channel-debug) & [Channel Issues FAQ](/faq/channel-issues)
- **Slow turns / stuck queues:** [Performance Debugging](/debug/performance-debug)

## Related Pages

- [Common Errors](/help/common-errors) — Quick remediation table for frequent error codes
- [Troubleshooting Hub](/help/troubleshooting) — Complete diagnostic decision tree
