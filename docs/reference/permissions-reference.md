---
title: Permissions Reference
description: Complete matrix of PersistentRbacStore roles, Gateway operator scopes, POSIX 0600 file permissions, and tool AccessProfiles in CoreBlow.
---

# Permissions Reference

Reference matrix of RBAC roles, WebSocket scopes, tool execution profiles, and local state file permissions enforced by CoreBlow.

## Built-In RBAC Roles (`src/security/rbac-store.ts`)

| Role | Inherited Role | Granted Operator Scopes | Allowed RPC Patterns |
| :--- | :--- | :--- | :--- |
| `owner` | `admin` | `operator.admin`, `*` | `*` |
| `admin` | `operator` | `operator.read`, `operator.write`, `operator.approvals`, `operator.pairing` | `*` |
| `operator` | `viewer` | `operator.read`, `operator.write` | `agent.*`, `agents.*`, `chat.*`, `sessions.*`, `models.*`, `status`, `health` |
| `viewer` | `—` | `operator.read` | `status`, `health`, `logs.*`, `agents.list`, `sessions.list`, `models.list`, `channels.status`, `config.get` |

## Tool Access Profiles (`src/security/tool-profiles.ts`)

- `full`: Complete enabled toolset bounded by active approvals and sandboxes.
- `read-only`: Permits inspection (`web_search`, `session_status`, `read_file`) while blocking mutating/exec tools (`exec` denied).
- `no-exec`: Disables shell execution tools cleanly while keeping structured workspace/memory tools active.

## Filesystem Mode Requirements (`coreblow security audit`)

Sensitive security files — `<COREBLOW_STATE_DIR>/security/rbac.db`, `vault.enc`, `vault.key`, `~/.coreblow/coreblow.json`, and SHA-256 hash-chained audit logs — must remain owner-only (`0600` POSIX mode).

## Related Documentation

- [Role-Based Access Control (RBAC)](/guides/security/authentication-and-rbac)
- [Authorization & Scopes](/guides/security/authentication-and-rbac)
- [Security Hardening Checklist](/guides/deploy/production-checklist)
