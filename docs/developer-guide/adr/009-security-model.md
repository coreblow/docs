---
title: "ADR-009: Defense-in-Depth Security & Sandboxing Model"
description: "Architectural Decision Record covering DM pairing, OS/Docker sandboxes, SecretRefs, and OWASP Agentic AI auditing"
read_when:
  - Reviewing architectural rationale for ADR-009: Defense-in-Depth Security & Sandboxing Model
---

# ADR-009: Defense-in-Depth Security & Sandboxing Model

## Status
Accepted

## Context
Self-hosted autonomous agents bridge untrusted external messages directly to host shells, browsers, credentials, and APIs, amplifying prompt injection and credential-exfiltration risks.

## Decision
Adopt default-closed **DM Pairing Guard** (`dmPolicy: "pairing"`), interactive exec approvals, containerized Docker / Linux Bubblewrap (`corebox`) sandboxing, non-plaintext **`SecretRef`** credential references, loopback-first Gateway binding (`127.0.0.1:19496`), and automated OWASP Agentic AI (`ASI01`–`ASI07`) security audits via `coreblow security audit` + `coreblow/trust`.

## Consequences

### Positive
- Strangers messaging public bots cannot run turns or access host files without explicit approval.
- Plaintext API keys never sit directly inside `coreblow.json` or log streams.

### Negative
- New deployments require one explicit pairing/approval step before first external DM execution.
