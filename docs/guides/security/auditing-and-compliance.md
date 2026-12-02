---
title: Security Auditing, Hash-Chained Logs, and Compliance
description: Tamper-evident SHA-256 audit logs (src/security/audit-logger.ts), coreblow security audit --deep checks, OWASP Agentic AI (ASI01-ASI10) coverage, and vulnerability disclosure.
read_when:
  - Running automated configuration, filesystem, and supply-chain security audits
  - Inspecting SHA-256 hash-chained audit logs and RBAC audit trails
  - Reviewing OWASP Agentic AI (ASI01-ASI10) mitigations and coordinated disclosure
---

# Security Auditing, Hash-Chained Logs, and Compliance

CoreBlow continuously verifies runtime posture through tamper-evident local logging, automated CLI/CI audits, and **OWASP Agentic AI (`ASI01`–`ASI10`)** guardrails.

## SHA-256 Hash-Chained Audit Log (`src/security/audit-logger.ts`)

Security-critical operations write chronologically to an append-only journal protected with `0o600` file permissions. Each record hashes the SHA-256 digest of the preceding entry so truncation or silent editing breaks the verification chain cleanly. Privileged events (including RBAC role grants via `formatRedactedRbacAudit`) scrub secrets with `redactSensitiveText` before disk persistence.

## Running Security & Ecosystem Audits

```bash
# Configuration, DM policy, 0600 file permissions, and dependency audit
coreblow security audit

# Deep audit including live probes and coreblow-trust ASI01-ASI10 verification
coreblow security audit --deep --json

# Automatically repair safe permission and config findings
coreblow security audit --fix
```

### Supply-Chain & Manifest Vetting (`dependency-denylist.ts`)

Extension and plugin installs are screened automatically across package manifests, `overrides`, and nested `node_modules` trees against malicious/blocked packages alongside dangerous flag checks (`dangerous-config-flags.ts`) and static TypeScript AST scans (`skill-scanner.ts`).

## OWASP Agentic AI (`ASI01`–`ASI10`) Alignment

`src/security/trust-policy-bridge.ts` maps runtime safeguards cleanly across all ten OWASP Agentic AI categories:

- **Trust Zones & Injection Defense (`ASI01`, `ASI09`, `ASI10`)**: Public Zone `0` channels wrapped cleanly, external `webhook`/`gmail` tags, unified thread supervision.
- **Data, Plugin & Execution Containment (`ASI02`, `ASI03`, `ASI04`, `ASI05`)**: `vault.enc` isolation, `SecretRedactor`, AST Skill Guard, OS/Docker/VM sandboxes, `rbac.db`, Pairing Guard.
- **Runaway Loop & DoS Bounds (`ASI06`, `ASI07`, `ASI08`)**: Pre-auth WebSocket budgets, token-bucket rate limiters, `maxRetriesPerGate = 2`, immutable `SKILL_LOCKED` guards.

## Coordinated Vulnerability Disclosure (`SECURITY.md`)

Report security vulnerabilities privately via GitHub Security Advisories on `coreblow/coreblow` or `security@coreblow.com` (48-hour acknowledgement target), specifying the affected source path on `main`, a reproducible PoC crossing a documented CoreBlow trust boundary, and suggested remediation.

## Related Documentation

- [Security Architecture Overview](/guides/security)
- [Execution Sandboxing](/guides/security/sandboxing)
- [Data Privacy & Retention](/guides/security/data-privacy)
