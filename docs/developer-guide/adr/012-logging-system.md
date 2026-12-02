---
title: "ADR-012: Structured Subsystem Logging & Redaction"
description: "Architectural Decision Record for subsystem-tagged JSONL logs, file size caps, and automatic secret scrubbing"
read_when:
  - Reviewing architectural rationale for ADR-012: Structured Subsystem Logging & Redaction
---

# ADR-012: Structured Subsystem Logging & Redaction

## Status
Accepted

## Context
Long-running multi-channel Gateways generate high log volumes across messaging transports and shell tools, risking leaked bearer tokens on stderr/disk or stdout JSON corruption during CLI automation.

## Decision
Route all logging through CoreBlow's subsystem logger (`src/logging/`), enforcing structured JSONL log files with automatic size caps, automatic secret redaction (`redact.ts`, `redact-bounded.ts`), `COREBLOW_LOG_LEVEL` overrides, scoped `diagnostics.flags`, strict separation of diagnostic logs off stdout in `--json` mode, and optional OpenTelemetry log export (`diagnostics.otel.logs`).

## Consequences

### Positive
- Safe `coreblow ... --json | jq` scripting without log noise breaking JSON parsers.
- Secrets in headers or tool args are redacted automatically before hitting disk or support bundles.

### Negative
- Deep wire-level HTTP debugging requires opting into targeted `diagnostics.flags`.
