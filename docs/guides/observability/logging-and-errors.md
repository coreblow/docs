---
title: Logging, Secret Redaction, and Support Bundles
description: Configure COREBLOW_LOG_LEVEL, targeted diagnostics.flags subsystems, clean --json stdout separation, and redacted diagnostic support bundles.
read_when:
  - Adjusting log verbosity or enabling subsystem wildcard debug flags
  - Exporting redacted .json, .jsonl, or .txt support bundles for bug reports
  - Troubleshooting missing logs or broken jq JSON output pipes
---

# Logging, Secret Redaction, and Support Bundles

CoreBlow writes structured subsystem logs (`src/logging/`) locally while protecting automated JSON scripts and scrubbing sensitive credentials automatically.

## Controlling Log Verbosity Cleanly

Override verbosity temporarily with `COREBLOW_LOG_LEVEL` (`silent | fatal | error | warn | info | debug | trace`) instead of modifying configuration files:

```bash
COREBLOW_LOG_LEVEL=debug coreblow channels status --probe
COREBLOW_LOG_LEVEL=trace coreblow gateway
```

### Targeted Subsystem Flags (`diagnostics.flags`)

Instead of flooding disk logs with global `trace` verbosity, enable scoped wildcard filters under `diagnostics.flags` in `~/.coreblow/coreblow.json`:

```json5
{
  diagnostics: {
    enabled: true,
    flags: ["telegram.http", "gateway.*"]
  }
}
```

Inspect live JSONL logs interactively inside the Web Control UI **Logs** (`logs`) tab powered by `logs.tail`.

## Support Bundles & Secret Redaction

When filing GitHub issues or investigating crashes:

1. Generate clean machine-readable snapshots (`--json` directs console diagnostics away from `stdout` in `src/logging/console.ts` so pipes remain valid JSON):
   ```bash
   coreblow doctor --json
   coreblow status --all --json
   ```
2. Export redacted bundles (`src/logging/diagnostic-support-bundle.ts`) producing `.json`, `.jsonl` (`application/x-ndjson`), and `.txt` summaries (`jsonSupportBundleFile`, `jsonlSupportBundleFile`, `textSupportBundleFile`) with bounded redaction (`diagnostic-support-redaction.ts`).
3. Confirm secrets (`Bearer` headers, provider keys, vault entries) remain redacted via `src/logging/redact.ts` and `redact-bounded.ts` before sharing traces publicly.

## Related Documentation

- [Monitoring & Health Probes](/guides/observability/monitoring-and-health)
- [Troubleshooting & First-Line Triage](/getting-started/troubleshooting)
- [Logging Reference](/guides/observability/logging-config)
