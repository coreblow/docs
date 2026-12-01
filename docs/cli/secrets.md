---
title: coreblow secrets
description: Audit, configure, reload SecretRefs, and manage encrypted local Credential Vault entries.
---

# coreblow secrets

Manage runtime credential resolution (`SecretRef`), audit plaintext secrets or precedence drift, and operate CoreBlow's encrypted local **Credential Vault** for browser-only blind autofill and 2FA/TOTP injection.

## Usage

```bash
coreblow secrets [options] [command]
coreblow secrets --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `audit` | Audit plaintext secrets, unresolved refs, and precedence drift |
| `configure` | Interactive secrets helper (provider setup, `SecretRef` mapping, preflight) |
| `apply` | Apply a previously generated secrets plan |
| `reload` | Re-resolve secret references and atomically swap the runtime snapshot |
| `vault` | Manage encrypted local Credential Vault entries (`add`, `list`, `remove`, `totp`) |

## Credential Vault Security Boundary

`coreblow secrets vault` stores encrypted credentials under `<COREBLOW_STATE_DIR>/security/vault.enc` (`0o600` mode). `vault list` and `--json` never print raw secret values, and vault injection is restricted to browser autofill with exact-origin verification and session secret redaction.

## Examples

```bash
# Audit plaintext credentials and unresolved SecretRefs
coreblow secrets audit

# Atomically reload SecretRefs without restarting the Gateway
coreblow secrets reload

# List Credential Vault entries (masked metadata only)
coreblow secrets vault list

# Generate a current TOTP code for a vault entry
coreblow secrets vault totp github-work
```

## Related

- [coreblow auth](/cli/auth)
- [coreblow security](/cli/security)
- [coreblow config](/cli/config)
