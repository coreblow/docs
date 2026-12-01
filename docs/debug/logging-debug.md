---
title: Logging Debugging
description: Troubleshoot log output, adjust COREBLOW_LOG_LEVEL, enable targeted diagnostics flags, and inspect redaction safely
---

# Logging Debugging

Diagnose missing logs, noisy subsystem chatter, or JSON output corruption using CoreBlow's subsystem logger (`src/logging/`) and scoped diagnostics flags.

## Override Log Verbosity Without Restarting Config Edits

Set `COREBLOW_LOG_LEVEL` (`silent | fatal | error | warn | info | debug | trace`) in your environment for one-shot commands or temporary restarts:

```bash
COREBLOW_LOG_LEVEL=debug coreblow channels status --probe
COREBLOW_LOG_LEVEL=trace coreblow gateway
```

## Targeted Subsystem Diagnostics (`diagnostics.flags`)

Instead of turning global logs to `trace` (which floods disk and stderr), enable narrow wildcard flags under `diagnostics.flags` in `coreblow.json`:

```json5
{
  diagnostics: {
    enabled: true,
    flags: ["telegram.http", "gateway.*"],
  },
}
```

## Common Logging Pitfalls

- **`--json` stdout separation:** In `--json` CLI mode, diagnostic console logs are routed away from `stdout` (`src/logging/console.ts`) so downstream `jq` pipelines always receive valid JSON.
- **Sensitive token redaction:** CoreBlow automatically redacts bearer tokens, API keys, and secrets via `src/logging/redact.ts` and `redact-bounded.ts`; inspect redacted markers before sharing support logs.

## Related Pages

- [Logging Reference](/logging) — Log levels, file caps, and redaction config
- [Overview Debugging](/debug/overview-debug) — First-response triage workflow
