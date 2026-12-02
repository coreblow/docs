---
title: "ADR-005: Plugin Architecture & CoreHub App Store"
description: "Architectural Decision Record unifying third-party capabilities as plugins governed by CoreHub 7-pillar discovery"
read_when:
  - Reviewing architectural rationale for ADR-005: Plugin Architecture & CoreHub App Store
---

# ADR-005: Plugin Architecture & CoreHub App Store

## Status
Accepted

## Context
Operators need a single, auditable model for discovering, verifying, installing, and updating skills, providers, channels, and custom tool packs outside core releases.

## Decision
Standardize "plugin" / "plugins" as the user-facing nomenclature backed by `coreblow.plugin.json` configuration schemas, slot isolation (`memory`, `contextEngine`), and the **CoreHub** App Store (`coreblow/corehub`, `https://coreblow.com/corehub`) enforcing SHA-256 checksums, scanner evidence, and OIDC publisher provenance.

## Consequences

### Positive
- Clear security trust boundary before executing untrusted community code inside an agent runtime.
- Unified `coreblow plugins` + `corehub` discovery workflow across CLI and Control UI.

### Negative
- Maintaining JSON Schema metadata in `coreblow.plugin.json` adds upfront authoring discipline.
