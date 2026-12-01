---
title: Security Design Model
description: Internal security boundaries, fail-closed RBAC persistence, coreblow-trust policy bridge, and boundary-safe filesystem containment in CoreBlow.
---

# Security Design Model

CoreBlow treats local gateway infrastructure, browser automation sessions, plugin hosts, and LLM tool runtimes as distinct security domains connected only through audited, fail-closed contracts.

## Key Architectural Invariants

1. **Fail-Closed Authorization**: Both `METHOD_SCOPE_GROUPS` (WebSocket) and `PersistentRbacStore` (`rbac.db`) default to deny on missing scopes, unknown roles, expired bindings, or SQLite database corruption.
2. **Least-Privilege Filesystem & Mode Hygiene**: `rbac.db`, `vault.enc`, `vault.key`, and hash-chained audit trails enforce POSIX `0600` (`0o600`) file permissions (`src/security/audit.ts` & `audit-logger.ts`).
3. **Browser Credential Separation**: `credential-vault.ts` never injects `vault://` secrets into model prompts, agent context windows, shell subprocess environments, or HTTP request logs.
4. **Workspace Boundary Jails (`safe-path.ts` / `path-jail`)**: Canonical `realpath` validation blocks symlink escapes and `../` traversal across workspace reads and uploads.

## Policy Evaluation Bridge (`coreblow-trust`)

`src/security/trust-policy-bridge.ts` invokes optional `coreblow-trust` (`COREBLOW_TRUST_BIN`) during `coreblow security audit` to evaluate structured OWASP Agentic AI rules (`ASI01`–`ASI10`) with a `5s` execution timeout and `32 KB` payload bound, degrading cleanly if the optional binary is not installed.

## Related Documentation

- [CoreBlow Security Model](/security-model)
- [Guardrails & OWASP ASI01–ASI10](/concepts/guardrails)
- [Secrets & Credential Vault](/security/secrets)
