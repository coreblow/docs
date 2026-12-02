---
title: "Logging Configuration & Redaction"
description: "Structured subsystem logging levels, file rotation size caps, console formatting, and secret redaction"
read_when:
  - Configuring logging level, JSONL destinations, and redaction settings
---

# Logging Configuration & Redaction

CoreBlow's structured logger (`src/logging/`) emits machine-parseable JSONL file logs alongside clean terminal output while automatically redacting API keys and tokens.

## Configuration (`coreblow.json` → `logging`)

```json5
{
  logging: {
    level: "info", // "silent" | "fatal" | "error" | "warn" | "info" | "debug" | "trace"
    consoleLevel: "info",
    redactSensitive: "tools",
  },
}
```

### Key Behaviors (`src/logging/`)

- **Environment Override:** `COREBLOW_LOG_LEVEL` temporarily overrides configured file/console log level without modifying `coreblow.json`.
- **Automatic File Size Cap:** `src/logging/logger.ts` enforces file size bounds so long-running Gateway daemons do not exhaust disk space.
- **Secret Redaction:** `src/logging/redact.ts` and `redact-bounded.ts` scrub credentials, authorization headers, and sensitive tool fields before writing logs or generating diagnostic support bundles (`diagnostic-support-redaction.ts`).
- **Tail Live Logs:** Inspect Gateway and channel logs anytime via:
  ```bash
  coreblow logs --follow --lines 100
  ```

## Related Pages

- [Logging Debugging](/guides/observability/logging-and-errors) — Enabling targeted `diagnostics.flags`
- [Monitoring Setup](/guides/observability/monitoring-and-health) — Forwarding logs to OpenTelemetry (`diagnostics.otel`)
