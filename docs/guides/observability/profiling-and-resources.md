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

## Pure-Rust HTTP Benchmarking with `coreblow-bench`

For zero-jitter HTTP/1.1 RTT and Time-To-First-Byte (TTFB) benchmarking against local or remote Gateway endpoints without Node.js event-loop overhead, use the standalone pure-Rust `coreblow-bench` CLI crate (`crates/coreblow-bench`):

```bash
# Build and benchmark the default local Gateway health endpoint (http://127.0.0.1:19496/health)
cargo run --manifest-path crates/coreblow-bench/Cargo.toml --release --

# Authenticated POST benchmark with custom concurrency, warmup, and JSON output
cargo run --manifest-path crates/coreblow-bench/Cargo.toml --release -- \
  -c 8 -n 200 -w 10 -X POST \
  -H "Content-Type: application/json" \
  --token "<gateway-token>" \
  -d '{"prompt":"ping"}' \
  --timeout-ms 5000 \
  --json \
  http://127.0.0.1:19496/health
```

| Flag | Default | Description |
| :--- | :--- | :--- |
| `[URL]` or `--url <URL>` | `http://127.0.0.1:19496/health` | Target HTTP/1.1 URL |
| `-c`, `--concurrency <N>` | `4` | Concurrent worker threads (`>= 1`) |
| `-n`, `--requests <N>` | `100` | Total measured requests (`>= 1`) |
| `-w`, `--warmup <N>` | `5` | Warmup requests discarded before timing |
| `-X`, `--method <METHOD>` | `GET` | HTTP method |
| `-H`, `--header <Name: Value>` | — | Custom HTTP header (repeatable) |
| `--token <TOKEN>` | — | Adds `Authorization: Bearer <TOKEN>` |
| `-d`, `--body <BODY>` | — | Request body string |
| `-t`, `--timeout-ms <MS>` | `5000` | Per-request timeout in milliseconds |
| `--json` / `--markdown` | human table | Emit machine-readable JSON or a Markdown summary table |
| `-h`, `--help` / `-V`, `--version` | — | Print CLI usage or version |

Each run reports TCP `connect`, `ttfb`, and full `rtt` latency statistics (`min`, `max`, `mean`, `stddev`, and `p50`/`p90`/`p95`/`p99` in both nearest-rank and R-7 linear-interpolated forms), `throughput_rps`, `successful_rps`, `throughput_bytes_per_sec`, HTTP `status_codes` and `errors` counts, and an equal-width `rtt_histogram` (up to `10` buckets).

## Core Logging, Redaction, and Hybrid Search Performance

CoreBlow includes runtime hot-path optimizations to keep Gateway latency steady under high tool and logging throughput:

- **Asynchronous Buffered Log Writes (`src/logging/logger.ts`)**: File log appends enqueue into a per-file asynchronous write buffer capped at `4 MB` (`MAX_PENDING_LOG_BUFFER_BYTES`) with a graceful process-exit flush, avoiding synchronous disk I/O stalls on active turns.
- **Cached Redaction Patterns & Native Fast Path (`src/logging/redact.ts`)**: Compiled redaction regexes are memoized in bounded caches (`256` individual patterns, `64` compiled pattern lists) and logging config lookups are cached with a `5s` TTL (`CONFIG_REDACTION_CACHE_TTL_MS`), delegating dynamic secret scanning to `@coreblow/native` (`AhoCorasick` + `RegexSet`) when available.
- **Single-Pass `O(N)` Linear Hybrid BM25 (`src/memory/hybrid-search.ts`)**: Linear hybrid search computes document BM25 scores and the maximum BM25 normalization denominator in a single `O(N)` pass before fusing vector and keyword scores.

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
