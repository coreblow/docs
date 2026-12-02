---
title: Profiling, Latency Probing, and Resource Debugging
description: Profile Gateway RTT with coreblow doctor --net, run corebench throughput benchmarks, detect stuck queues, inspect exported trajectories, and bound disk usage.
read_when:
  - Diagnosing slow turn latency, stuck processing lanes, or high RAM/disk usage
  - Running coreblow doctor --net or full-stack corebench benchmarks
  - Exporting sanitized agent trajectories and JSON audit reports
---

# Profiling, Latency Probing, and Resource Debugging

Pinpoint whether slow responses originate in upstream providers, network round-trips, busy session lanes, or oversized workspace prompts using CoreBlow's built-in profiling and reporting tools.

## Network Probing & `corebench` Benchmarking

```bash
# Built-in Gateway connectivity & latency probe
coreblow doctor --net

# Export structured diagnostic and trajectory artifacts cleanly
coreblow status --all --json
coreblow cron runs --id <jobId> --json
coreblow flows list --json
coreblow export-trajectory
```

For repeatable multi-turn throughput and RTT regression benchmarking, pair exported trajectories with the dedicated **`corebench`** satellite repository (`coreblow/corebench`).

## Isolating Slow Turns & Busy Queues

1. **Measure Gateway vs. Provider Latency**: Separate local pre-flight steps (workspace bootstrap assembly, Cory SQLite WAL recall, sandbox launch) from upstream model TTFT/TPS using `diagnostics.otel` or **Logs** (`logs.tail`).
2. **Detect Stuck Sessions**: Tune `diagnostics.stuckSessionWarnMs` (`120000` ms default) to log warnings when turns stall in tool calls or provider retries.
3. **Inspect Busy Lanes**: Active foreground turns and `CommandLane.Cron` / `CommandLane.CronNested` lanes automatically coordinate heartbeat deferrals (`HEARTBEAT_SKIP_LANES_BUSY`).
4. **Watch Media & Debounce Bounds**: Remember inbound caps (`6 MiB` images, `16 MiB` audio/video, `100 MiB` documents, `2048` debounce keys, `100` thread bindings per channel with `24h` TTL).

## Rebuilding Corrupted Search Indexes or Stale Memory

If semantic recall stalls or misses recent workspace documents:

```bash
coreblow memory status
coreblow memory index --force
```

Monitor **Workspace Drawer** entries (`120` max entries, depth `2`) and verify heavy directories (`node_modules`, `dist`, `.git`) stay excluded.

## Related Documentation

- [Backup, Restore & Performance Tuning](/guides/operations/backup-and-performance)
- [Memory & RAG Architecture](/user-guide/memory-and-rag)
- [Telemetry, Metrics & Tracing](/guides/observability/telemetry-metrics-tracing)
