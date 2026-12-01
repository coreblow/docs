---
title: Guardrails & OWASP Agentic AI (ASI01-ASI10)
description: Runtime guardrails, Trust Zones 0/1/2, input sanitization, PII/content filtering, and OWASP ASI01-ASI10 defenses in CoreBlow.
---

# Guardrails & OWASP Agentic AI (`ASI01`–`ASI10`)

CoreBlow maps its runtime guardrails directly against the **OWASP Agentic AI Top 10 (`ASI01`–`ASI10`)** risk taxonomy (`src/security/trust-policy-bridge.ts`, `src/security/guardrails.ts`, and `src/security/trust-zones.ts`).

## OWASP Agentic AI Mitigation Matrix (`ASI01`–`ASI10`)

| ID | Risk Category | CoreBlow Runtime Defense |
| :--- | :--- | :--- |
| `ASI01` | Agent Goal Hijack / Prompt Injection | Trust Zones (`0`/`1`/`2`), `dmScope: per-channel-peer`, and `DialecticUserModel` staging |
| `ASI02` | Information / Credential Leakage | `SecretRedactor`, `vault.enc` browser-only isolation, `0600` audit redaction |
| `ASI03` | Supply Chain Risks | AST `skill-scanner.ts`, `dependency-denylist.ts`, CoreHub manifest checks |
| `ASI04` | Insecure Tool Execution | Path jail bounds, strict JSON schema validation, OS/container sandboxes |
| `ASI05` | Privilege Escalation | Ed25519 pairing guard, `METHOD_SCOPE_GROUPS`, SQLite WAL `rbac.db` |
| `ASI06` | Unbounded Loops & Resource Exhaustion | Turn budgets, rate limits, `execute_code` 50-call / 300s caps |
| `ASI07` | Memory Corruption | Immutable `CONSTRAINTS.md` governance tags preserved across compaction |
| `ASI08` | Denial of Service | Pre-auth WebSocket budgets, worker timeouts, `trustedProxies` deny-by-default |
| `ASI09` | Inter-Agent / A2A Hijacking | Signed Gateway auth, A2A SSRF guards (`assertSafeA2aUrl`), outbound redaction |
| `ASI10` | Shadow / Unmonitored Execution | Centralized `ServiceRegistry` tracking, Emergency Stop (`coreblow pause`) |

## Configurable Guardrail Profiles

Configure runtime strictness via `Guardrails` (`src/security/guardrails.ts`), combining PII masking, prompt-injection sanitization (`input-sanitizer.ts`), content filters, and toxicity/bias classifiers.

## Related Documentation

- [CoreBlow Security Model](/security-model)
- [Compliance & Responsible Disclosure](/security/compliance)
- [Tools & Security Scanning Guide](/tools-scanning-guide)
