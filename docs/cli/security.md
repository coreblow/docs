---
title: coreblow security
description: Audit CoreBlow config and local state for security posture, and manage Gateway RBAC roles.
read_when:
  - Running automated security audits (--deep, --fix, --json)
  - Granting, revoking, or listing TTL-bounded RBAC role bindings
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

# Inspect RBAC roles and principal bindings (with optional expiration TTL on grant)
coreblow security rbac list --json
coreblow security rbac grant --principal user:alice --role operator --expires-in 24h
```

## Failure & Recovery

| Failure Symptom | Likely Cause | Recovery Action |
| --- | --- | --- |
| World- or group-readable credential files flagged | File permissions looser than `0600` | Run `coreblow security audit --fix` to apply safe permissions |
| `--deep` probe fails authentication | Protected Gateway requires token/password | Pass `--token "$COREBLOW_GATEWAY_TOKEN"` or `--password <secret>` |

## Related

- [coreblow secrets](/cli/secrets)
- [coreblow approvals](/cli/approvals)
- [Security Model](/guides/security/security-model)
