---
title: Security & Ecosystem Auditing
description: Run coreblow security audit, CoreBlow Trust OWASP Agentic AI checks, and release-sync verification gates
---

# Security & Ecosystem Auditing

CoreBlow ships built-in auditing workflows across runtime configuration, tool policies, supply-chain dependencies, and fleet repositories.

## 1. Runtime Security Audit (`coreblow security audit`)

```bash
coreblow security audit
coreblow security audit --json
```

Inspects Gateway bind addresses, token strength, file permissions on `~/.coreblow`, SecretRef adoption, channel `dmPolicy` safety, sandbox boundaries, and optional integration with **`coreblow-trust`** (`coreblow/trust`, evaluating OWASP Top 10 for Agentic AI `ASI01`–`ASI07`).

## 2. Config & Installation Integrity (`coreblow doctor`)

```bash
coreblow config validate --json
coreblow doctor
```

Checks schema correctness, UI protocol freshness, stale legacy keys, and startup channel health.

## 3. Ecosystem & Fleet Supply-Chain Audits

When developing from the monorepo (`coreblow/coreblow`):

```bash
node scripts/check-release-sync.mjs
node scripts/check-ecosystem-contracts.mjs --local-only
node scripts/check-fleet-supply-chain.mjs --local-only
```

## Related Pages

- [Security Overview](/security) — Gateway threat model & sandboxing
- [CLI: security](/cli/security) — Security command reference
- [Ecosystem & Satellite Fleet](/ecosystem-fleet) — `coreblow/trust` and fleet governance
