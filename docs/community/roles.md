---
title: Maintainer & Contributor Roles
description: Community governance, maintainer responsibilities, CODEOWNERS boundaries, and review expectations in CoreBlow
---

# Maintainer & Contributor Roles

CoreBlow keeps governance transparent across `coreblow/coreblow` and its active public satellite fleet.

## Roles & Responsibilities

| Role | Scope & Responsibilities |
| --- | --- |
| **Lead Maintainer** | Architecture stewardship (`Febrinanda` / `@febrinanda`), roadmap approvals, security boundary review, and signed OIDC release authorization |
| **Subsystem / Satellite Maintainers** | Ownership over core subsystems or satellite repositories (`corehub`, `corechat`, `corebar`, `corebox`, `corebench`, `trust`, `dolphin`, `docs`), package version alignment, and issue triage |
| **Contributors** | Verified bug fixes, test coverage, documentation improvements, and extensions submitted via linear PRs following `CONTRIBUTING.md` |

## Restricted `CODEOWNERS` Surfaces

Security-sensitive runtime boundaries covered by `CODEOWNERS` (authentication, pairing stores, sandbox enforcement, release workflows, and credentials) must not receive unrequested drive-by edits unless a listed owner explicitly asks for or reviews the change.

## Related Pages

- [Contributing Guide](/contribution-guide) — PR scope & approval expectations
- [Review Process](/review-process) — Quality gates and CODEOWNERS checks
