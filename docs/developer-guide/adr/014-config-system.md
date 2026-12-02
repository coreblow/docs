---
title: "ADR-014: JSON5 Configuration & SecretRef Schema System"
description: "Architectural Decision Record for validated JSON5 configuration (coreblow.json), Zod schemas, and non-plaintext SecretRefs"
read_when:
  - Reviewing architectural rationale for ADR-014: JSON5 Configuration & SecretRef Schema System
---

# ADR-014: JSON5 Configuration & SecretRef Schema System

## Status
Accepted

## Context
Hand-edited operator configurations require readable comments and trailing commas while enforcing strict schema validation, hot/safe migration, and external secret references.

## Decision
Store Gateway configuration in **JSON5** (`~/.coreblow/coreblow.json`) validated strictly against generated Zod/JSON schemas (`coreblow config validate`), disallowing unknown keys at critical security boundaries while supporting declarative **`SecretRef`** objects (`source: "env" | "file" | "exec"`) and schema-aware migrations via `coreblow doctor`.

## Consequences

### Positive
- Catches typos and invalid enums at startup before partial channel misconfiguration occurs.
- Keeps repository-tracked config templates free of raw API keys.

### Negative
- Extension authors must declare `configSchema` accurately inside `coreblow.plugin.json`.
