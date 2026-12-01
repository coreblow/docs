---
title: Security Overview
description: CoreBlow defense-in-depth security model — Trust Zones 0/1/2, SQLite WAL RBAC, Browser-Only Credential Vault, OS & Cloud Sandboxes, and AST Skill Scanning.
---

# Security

CoreBlow enforces defense-in-depth across every ingress channel, model turn, browser session, plugin install, and isolated code execution backend.

## Core Security Controls

- **Trust Zones & OWASP Agentic AI (`ASI01`–`ASI10`)**: Strict boundary separation between untrusted public ingress (Zone `0`), authenticated users (Zone `1`), and operators (Zone `2`).
- **Persistent SQLite WAL RBAC (`rbac.db`)**: Mode `0600` role-binding ledger (`owner`, `admin`, `operator`, `viewer`) that fails closed on database corruption (`src/security/rbac-store.ts`).
- **Browser-Only Encrypted Credential Vault (`vault.enc`)**: AES-encrypted storage (`0600`) with dual exact-origin DOM verification and 2FA/TOTP — zero `vault://` secret exposure to shell tools or HTTP logs.
- **Secret Redactor & Audit Journal**: Automatic output scrubbing (`src/security/secret-redactor.ts`) targeting zero leaked secrets alongside SHA-256 hash-chained audit logs (`0o600`).
- **OS, Container & MicroVM Sandboxing**: Apple Seatbelt (`sandbox-exec`), Linux Bubblewrap (`bwrap`), hardened Docker (`--read-only`, `--tmpfs /tmp`), SSH, `vm_isolate`, Daytona, E2B, and `corebox`.
- **AST Skill & Dependency Guards**: Static TypeScript AST scanning (`skill-scanner.ts`) plus plugin `dependency-denylist.ts` enforcement across manifests, `overrides`, and nested `node_modules`.

## Routine Security Commands

```bash
# Audit configuration, file permissions, channels, and coreblow-trust policy rules
coreblow security audit --deep

# Trigger immediate global Emergency Stop or resume normal runs
coreblow pause --reason "Investigating suspicious activity"
coreblow resume
```

## Related Documentation

- [Security Model Architecture](/security-model)
- [Role-Based Access Control (RBAC)](/security/rbac)
- [Execution Sandboxing](/security/sandboxing)
- [Security Hardening Checklist](/start/security-hardening)
