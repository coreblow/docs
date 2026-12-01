---
title: coreblow security
description: Audit CoreBlow config and local state for security posture, and manage Gateway RBAC roles.
---

# coreblow security

Audit CoreBlow configuration and local file permissions for common security risks, and manage persistent Gateway **RBAC** roles and principal bindings.

## Usage

```bash
coreblow security [options] [command]
coreblow security --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `audit` | Audit config and local state (`--deep`, `--fix`, `--token`, `--password`, `--json`) |
| `rbac` | Manage persistent Gateway RBAC roles and principal bindings (`list`, `grant`, `revoke`) |

## Examples

```bash
# Run a local security posture audit
coreblow security audit

# Include live Gateway probes in the audit
coreblow security audit --deep --json

# Apply safe file-permission and configuration remediations
coreblow security audit --fix

# Inspect RBAC roles and principal bindings
coreblow security rbac list
```

## Related

- [coreblow secrets](/cli/secrets)
- [coreblow approvals](/cli/approvals)
- [Security Model](/security-model)
