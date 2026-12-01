---
title: Security Compliance & Vulnerability Disclosure
description: OWASP ASI01-ASI10 alignment, coordinated vulnerability disclosure policy (SECURITY.md), data retention, and audit compliance in CoreBlow.
---

# Security Compliance & Vulnerability Disclosure

CoreBlow aligns operational controls with **OWASP Agentic AI (`ASI01`–`ASI10`)**, maintains strict workspace data governance (`data-retention.ts`), and follows a transparent coordinated disclosure process (`SECURITY.md`).

## OWASP Agentic AI (`ASI01`–`ASI10`) Coverage

`src/security/trust-policy-bridge.ts` evaluates deployed configurations against `ASI01`–`ASI10` policy bundles via `coreblow security audit`, covering Trust Zones (`ASI01`), vaulted secret isolation (`ASI02`), plugin/skill AST & dependency vetting (`ASI03`), sandboxed tools (`ASI04`), RBAC/pairing (`ASI05`), bounded execution (`ASI06`), immutable constraints (`ASI07`), anti-DoS timeouts (`ASI08`), signed agent envelopes (`ASI09`), and unified thread supervision (`ASI10`).

## Coordinated Vulnerability Disclosure (`SECURITY.md`)

Report security issues privately via GitHub Security Advisories on `coreblow/coreblow` or email `security@coreblow.com` (48-hour initial acknowledgement). Effective reports include:

1. Exact vulnerable path (`file`, function, line range) on current `main`.
2. Reproducible PoC crossing a documented CoreBlow trust boundary (prompt injection without a policy/sandbox bypass or multi-tenant assumptions on one shared operator gateway are out of scope).
3. Impact assessment and suggested remediation.

## Related Documentation

- [Guardrails & OWASP ASI01–ASI10](/concepts/guardrails)
- [Data Privacy & Retention](/data-privacy)
- [Audit Logging & Integrity Verification](/security/audit-logging)
