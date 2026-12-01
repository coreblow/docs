---
title: Role-Based Access Control (RBAC)
description: Persistent SQLite WAL RBAC store (rbac.db, mode 0600), built-in roles (owner, admin, operator, viewer), TTL bindings, and fail-closed enforcement.
---

# Role-Based Access Control (`rbac.db`)

CoreBlow enforces persistent role-based permissions via `PersistentRbacStore` (`src/security/rbac-store.ts`), backed by SQLite `WAL` (`<COREBLOW_STATE_DIR>/security/rbac.db` or `COREBLOW_RBAC_STORE_PATH`) created with strict `0600` (`0o600`) file permissions.

## Built-In Role Hierarchy

| Role | Inherits | Scopes | Methods |
| :--- | :--- | :--- | :--- |
| `owner` | `admin` | `operator.admin`, `*` | `*` |
| `admin` | `operator` | `operator.read`, `operator.write`, `operator.approvals`, `operator.pairing` | `*` |
| `operator` | `viewer` | `operator.read`, `operator.write` | `agent.*`, `agents.*`, `chat.*`, `sessions.*`, `models.*`, `status`, `health` |
| `viewer` | `—` | `operator.read` | `status`, `health`, `logs.*`, `agents.list`, `sessions.list`, `models.list`, `channels.status`, `config.get` |

## Fail-Closed Enforcement & TTL Bindings

- **Enforcement modes (`RbacEnforcementMode`)**: `"off"`, `"advisory"`, or `"enforced"`.
- **Fail-closed corruption safety**: If `rbac.db` cannot be opened, fails integrity checks, or lacks valid schema state while enforced, `PersistentRbacStore` denies access rather than degrading silently to allow-all.
- **Expiring role grants**: Bindings accept explicit TTL durations (`parseDurationToMs`, e.g. `30m`, `24h`, `7d`) and log redacted audit messages (`formatRedactedRbacAudit`).

## Related Documentation

- [Authorization & Scopes](/security/authorization)
- [Permissions Reference](/reference/permissions-reference)
- [Security Design Model](/design/security-model)
