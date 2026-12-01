---
title: Agent Debugging
description: Debug CognitiveCoordinator turns, Tier 0/1/2 routing, 5-gate circuit breakers, skill injection, and redacted trajectory bundles in CoreBlow.
---

# Agent Debugging

Inspect turn classification, prompt hydration, tool execution policy, deterministic CoreFlow PR gate failures, and multi-turn trajectories cleanly using CoreBlow diagnostics.

## Inspecting Turn & Gate Behavior

Run single-turn test probes directly from CLI with verbose logs:

```bash
# Run an isolated turn with verbose logging
coreblow agent --message "Explain current workspace files" --verbose

# Inspect recent Gateway & coordinator events
coreblow logs --follow --level debug
```

Check `CognitiveCoordinator` telemetry counters (`turnsTotal`, `memoryInjected`, `skillsInjected`, `warroomEscalated`, `degradedErrors`) when troubleshooting skipped skills or fallback routes.

## Exporting Sanitized Turn Trajectories (`coreblow export-trajectory`)

Capture a portable, secret-redacted bundle containing session events, system prompt hashes, and tool calls (`src/trajectory/export.ts`, supporting up to `250,000` events and `50 MB` session logs):

```bash
# Export trajectory bundle for bug analysis or EvoLoop inspection
coreblow export-trajectory --session <sessionId> --output ./trajectory-bundle
```

## Troubleshooting Stuck Loops & Gate Failures

- If `runDeterministicPrGates` reports `circuit_breaker_tripped`, inspect the failing gate output (`typecheck`, `lint`, `unit_tests`, `security`, or `diff_auditor`) and resolve root compile/secret issues manually rather than retrying blind edits.
- If a standing `/goal` loop stalls, check `/goal status` (`GoalContractStore`) or cancel with `/goal cancel`.

## Related Documentation

- [Agent Lifecycle Design](/design/agent-lifecycle)
- [CoreFlow Orchestration](/concepts/war-room)
- [Memory Debugging](/debug/memory-debug)
