---
title: Security Architecture & Defense-in-Depth
description: CoreBlow's defense-in-depth security model — Trust Zones 0/1/2, SQLite WAL RBAC (rbac.db), Browser-Only Vault (vault.enc), SecretRedactor, OS/container sandboxes, and OWASP ASI01-ASI10 alignment.
read_when:
  - Reviewing CoreBlow's end-to-end threat model and trust boundaries
  - Auditing runtime security posture with coreblow security audit --deep
  - Configuring Emergency Stop (coreblow pause) and Trust Zones
---

# Security Architecture & Defense-in-Depth

CoreBlow secures every ingress channel, model turn, browser session, plugin load, and code execution backend around explicit **Trust Zones** and fail-closed defaults.

## Defense-in-Depth Security Controls

| Control Layer | Implementation | Security Guarantee |
| --- | --- | --- |
| **Trust Zones `0` / `1` / `2`** | `src/security/trust-policy-bridge.ts`, `guardrails.ts` | Untrusted public ingress (`Zone 0`) cannot mutate operator files or bypass policy gates (`OWASP ASI01`–`ASI10`) |
| **SQLite WAL RBAC (`rbac.db`)** | `src/security/rbac-store.ts` (`0600`) | Persistent `owner`/`admin`/`operator`/`viewer` roles that fail closed on database corruption |
| **Browser-Only Vault (`vault.enc`)** | `src/security/credential-vault.ts` (`0600`) | Encrypted browser logins/2FA TOTP with exact-origin DOM verification (`normalizeVaultOrigin`), zero LLM/shell exposure |
| **Secret Redaction (`SecretRedactor`)** | `src/security/secret-redactor.ts` | Strips API keys, PEM blocks, and dynamic vault secrets from logs/tool results (`FINAL_SECRET_HITS=0`) |
| **OS & Cloud Sandboxes** | `os-sandbox.ts`, `multi-backend-executor.ts` | Apple `sandbox-exec`, Linux `bwrap`/`corebox`, hardened Docker, `vm_isolate`, SSH, Daytona, E2B |
| **AST & Supply-Chain Guards** | `skill-scanner.ts`, `dependency-denylist.ts` | Static TypeScript AST scan + recursive manifest/`overrides`/`node_modules` vetting |
| **Hash-Chained Audit Trail** | `src/security/audit-logger.ts` (`0600`) | Tamper-evident SHA-256 hash-chained log + redacted RBAC audit entries |

## Essential Security Commands

```bash
# Run configuration, file mode, DM policy, and coreblow-trust ASI01-ASI10 checks
coreblow security audit --deep --json

# Remediate file modes and flagged insecure defaults automatically
coreblow security audit --fix

# Trigger immediate global Emergency Stop or resume runtime execution
coreblow pause --reason "Investigating suspicious activity"
coreblow resume
```

## Deep-Dive Security Guides

- [Execution Sandboxing & Backends](/guides/security/sandboxing)
- [Authentication, Scopes & RBAC](/guides/security/authentication-and-rbac)
- [Secrets Vault, Keys & Encryption](/guides/security/secrets-and-encryption)
- [Network Hardening, CORS, CSP & Rate Limits](/guides/security/network-hardening)
- [Auditing & OWASP Compliance](/guides/security/auditing-and-compliance)
