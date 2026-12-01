---
title: Audit Logging & Integrity Verification
description: Tamper-evident SHA-256 hash-chained audit logs (0o600), deep security audits (coreblow security audit --deep), and redacted RBAC logs in CoreBlow.
---

# Audit Logging & Integrity Verification

CoreBlow records security-critical events and provides built-in deep configuration audits so operators can verify permission hygiene, pairing state, and OWASP `ASI01`–`ASI10` compliance continuously.

## SHA-256 Hash-Chained Audit Journal (`src/security/audit-logger.ts`)

Security events persist to an append-only audit log written with `0o600` mode enforcement. Each record chains the SHA-256 digest of the previous entry so log truncation or silent modification is immediately detectable during forensic review.

Sensitive values inside RBAC and tool events pass through `redactSensitiveText` (`formatRedactedRbacAudit`) before hitting disk so secrets never enter audit archives.

## Running Automated Security Audits (`coreblow security audit`)

Execute local and deep diagnostic checks regularly:

```bash
# Standard configuration, channel DM policy, and permission audit
coreblow security audit

# Deep audit (includes live probes and optional coreblow-trust ASI01-ASI10 policy checks)
coreblow security audit --deep --json

# Automatically apply safe remediation fixes (file permissions, unsafe flags)
coreblow security audit --fix
```

Audit reports cover filesystem permissions (`0600` checks), DM policies (`per-channel-peer`), Gateway auth exposure, plugin dependency denylist violations, and dangerous configuration flags (`dangerous-config-flags.ts`).

## Related Documentation

- [CoreBlow Security Model](/security-model)
- [Guardrails & OWASP ASI01–ASI10](/concepts/guardrails)
- [Security Hardening Checklist](/start/security-hardening)
