---
title: "ADR-010: Single-Gateway & Multi-Host Deployment Strategy"
description: "Architectural Decision Record for single-writer Gateway persistence, Node Host offloading, and OIDC release artifacts"
read_when:
  - Reviewing architectural rationale for ADR-010: Single-Gateway & Multi-Host Deployment Strategy
---

# ADR-010: Single-Gateway & Multi-Host Deployment Strategy

## Status
Accepted

## Context
Users deploy CoreBlow across personal laptops (`apps/desktop/`), single-board Linux hubs, Docker Compose stacks, cloud VMs, and Kubernetes clusters while needing predictable upgrades and verifiable binary provenance.

## Decision
Standardize on a single-writer Gateway control plane (`~/.coreblow`) deployable natively via `npm` / Homebrew / Nix / Desktop installers (`apps/desktop/`) or `ghcr.io/coreblow/coreblow` containers (`Dockerfile`), paired with distributed **Node Hosts** for remote device execution and signed GitHub Releases (`SHA256SUMS.txt`, CycloneDX SBOMs, and OIDC build provenance attestations).

## Consequences

### Positive
- Consistent operational model from Raspberry Pi to Kubernetes StatefulSets.
- Cryptographically verifiable release artifacts across npm, Homebrew, Nix, GHCR, and Desktop.

### Negative
- Multi-region active-active Gateway writes sharing one SQLite database are intentionally unsupported.
