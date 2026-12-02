---
title: "ADR-013: Typed Error Classification & Failover Recovery"
description: "Architectural Decision Record for typed FailoverReason handling, diagnostic support bundles, and fail-closed gates"
read_when:
  - Reviewing architectural rationale for ADR-013: Typed Error Classification & Failover Recovery
---

# ADR-013: Typed Error Classification & Failover Recovery

## Status
Accepted

## Context
Silent fallbacks or untyped exception strings mask credential expiry, rate-limit cooldowns, and security boundary failures across async channels and background cron runners.

## Decision
Classify recoverable model errors (`FailoverReason`), cron outcomes (`CronRunStatus`, `errorKind: "delivery-target"`), heartbeat skips (`HEARTBEAT_SKIP_*`), and security gate denials (`SecurityCheckResult`) as explicit discriminated unions—failing closed on security/config checks while routing transient provider/network failures into cooldown-aware fallbacks and failure alerts.

## Consequences

### Positive
- Operators receive actionable error causes in CLI, Control UI, and cron run logs.
- Security guards never degrade silently to permissive defaults on parse or auth error.

### Negative
- Channel and provider plugins must map transport-specific HTTP codes cleanly into canonical error kinds.
