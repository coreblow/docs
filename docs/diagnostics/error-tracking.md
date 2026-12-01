---
title: Error Tracking & Support Bundles
description: Capture structured diagnostic support bundles, redacted error logs, and stack traces without leaking secrets
---

# Error Tracking & Support Bundles

CoreBlow tracks subsystem errors through structured JSONL logs, exit-code classifications, and redacted diagnostic support bundles (`src/logging/diagnostic-support-bundle.ts`).

## Generating Clean Diagnostic Output

When investigating recurring crashes or channel adapter failures:

1. Reproduce with scoped debug flags (`COREBLOW_LOG_LEVEL=debug` or `diagnostics.flags`) rather than leaking secrets in raw traces.
2. Export JSON status snapshots cleanly (`--json` automatically separates diagnostics from stdout JSON payloads):
   ```bash
   coreblow doctor --json
   coreblow channels status --probe --json
   coreblow status --all --json
   ```
3. Review redaction markers (`src/logging/diagnostic-support-redaction.ts`, `src/logging/redact.ts`) before uploading any log snippet to GitHub Issues.

## Support Bundle File Conventions

`diagnostic-support-bundle.ts` structures machine-readable diagnostics cleanly as `.json`, `.jsonl` (`application/x-ndjson`), and `.txt` summaries (`jsonSupportBundleFile`, `jsonlSupportBundleFile`, `textSupportBundleFile`) with bounded redaction so large headers or binary payloads cannot bloat bug reports.

## Related Pages

- [Common Errors](/help/common-errors) — Quick lookup of frequent errors & fixes
- [Logging Debugging](/debug/logging-debug) — Enabling targeted subsystem flags
- [Issue Triage Guide](/issue-triage) — Submitting reproducible reports cleanly
