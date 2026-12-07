---
title: "CoreBlow Security Model"
description: "Multi-layered trust architecture covering OWASP ASI01-ASI10, Trust Zones 0/1/2, Persistent RBAC, Encrypted Credential Vault, Emergency Stop, and Sandboxing."
read_when:
  - Reviewing Trust Zones, pre-mutation checkpoints, and Emergency Stop defenses
---

# CoreBlow Security Model

CoreBlow builds zero-trust isolation directly into the Gateway microkernel (`src/security/` and `src/sandbox/`), protecting operator credentials, local filesystems, and external messaging surfaces.

## Defense-in-Depth Pipeline

```text
  Inbound Request / Turn (Zone 0 Public | Zone 1 Authenticated | Zone 2 Operator)
         │
         ▼
  1. Gateway Auth, Origin Check & Auth Rate Limiter (trustedProxies deny-by-default)
         │
         ▼
  2. Persistent SQLite WAL RBAC (rbac.db, mode 0600, fail-closed on corruption)
         │
         ▼
  3. OWASP ASI01-ASI10 Guardrails & Emergency Stop Gate (coreblow pause / resume)
         │
         ▼
  4. Tool Policy, Exec Approvals & Sandboxed Runtime (Seatbelt / bwrap / Docker / MicroVM)
         │
         ▼
  5. Secret Redactor & Tamper-Evident Audit Logger (0600 hash-chained logs)
```

## Trust Zones (`src/security/trust-zones.ts`)

- **Zone `0` (`public`)**: Group chats, unverified webhooks, and external web content (`zone0`, `public`, `untrusted`, `webhook`); blocked across prompt `remember:`/`ingat:` directives, the `memory_store` tool, and Dialectic User Modeling (`normalizeTrustZone`) from mutating private Cory `USER.md` / durable `MEMORY.md` / `constraint` layers or promoting EvoLoop skills (signals stage to the review proposal queue instead).
- **Zone `1` (`authenticated`)**: Known paired peers isolated by `dmScope: "per-channel-peer"` with read/write policies bounded by configured tool profiles.
- **Zone `2` (`operator`)**: Local CLI, authenticated Control UI sessions, and approved nodes permitted to apply config (`operator.admin`), manage checkpoints (`/rollback`), and resolve execution approvals.

## Emergency Stop & Pre-Mutation Checkpoints

- **Emergency Stop (`src/security/emergency-stop.ts`)**: `coreblow pause` (or Control UI E-Stop) atomically halts ReAct tool loops and agent execution across the Gateway until `coreblow resume`.
- **Checkpoint Manager (`src/security/checkpoint-manager.ts`)**: Captures file hashes and backups before `write_file`/`patch`/`multi_patch`, supporting instant `/rollback`.

## Guardrails Enforcement Policies (`src/security/guardrails.ts`)

`GuardrailsEngine` coordinates `ToxicityDetector`, `BiasDetector`, `PIIScanner`, `ContentFilter`, and `SafetyReport` across five enforcement policies (`coding-safe`, `standard`, `strict`, `permissive`, `monitor`):

- **`coding-safe` (Developer & Operator Default)**: Used by default for authenticated operator sessions (`Zone 1`/`Zone 2`) and `AgentLifecycle`. Disables false-positive `profanity`/`spam` content-filter rules, neutralizes technical coding phrases (such as `kill <pid>`, `process.kill`, `pkill`, `sql injection attack`, `attack surface`, `threat model`, and `fork bomb`) before threat matching, and configures `PIIScanner` (using single-pass offset-based span replacement) to skip loopback/RFC1918 IPv4 addresses (`skipPrivateIps`), verify 16-digit card candidates via Luhn checksum (`validateCreditCardLuhn`), and ignore unformatted numeric timestamps/build IDs (`skipUnformattedPhones`).
- **`standard` (Public Ingress Default)**: Applied automatically when `trustZone` is `zone0` or `public`, enforcing full toxicity, content-filter, and PII masking controls.
- **`strict` / `permissive` / `monitor`**: `strict` blocks on toxic content, bias, PII, and content violations; `permissive` masks PII without blocking; `monitor` records findings for audit without blocking or masking.

## Related Documentation

- [Security Design Model](/guides/security)
- [Guardrails & OWASP ASI01–ASI10](/guides/security/auditing-and-compliance)
- [Execution Sandboxing](/guides/security/sandboxing)
