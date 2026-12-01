---
title: Plugin Permissions & Capability Consent
description: CoreHub capability declarations (network, filesystem, shell, credentials, webhook), CapabilityConsentLedger, and PathJail FS boundaries in CoreBlow.
---

# Plugin Permissions & Capability Consent

CoreBlow does not trust third-party extensions implicitly. Plugins declare explicit permissions (`COREHUB_CAPABILITIES` in `src/plugins/app-store-contract.ts`) and enforce filesystem boundary guards (`src/plugins/sandbox.ts`).

## Declared Capability Scopes

| Capability | Permitted Actions |
| :--- | :--- |
| `network` | Outbound HTTP requests (still subject to SSRF guards) |
| `filesystem` | Scoped file reads/writes bounded inside `PathJail` roots (`sandbox.ts`) |
| `shell` | Subprocess execution routed through host `exec.approvals` |
| `credentials` | Managed auth profile / SecretRef resolution (never `vault://` browser passwords) |
| `webhook` | Inbound Gateway webhook mapping registration |

## Operator Consent Ledger (`CapabilityConsentLedger`)

Installing a CoreHub package only stages files after SHA-256 verification. Activation fails closed until explicit operator consent is recorded:

```bash
coreblow plugins consent <pluginId> --grant network,filesystem
```

Or via CoreHub HTTP governance (`POST /api/corehub/consent` with `operator.admin` scope). Inside the runtime, `PathJail.forPlugin` blocks traversal attempts outside the plugin's assigned data and read-only workspace roots (`readOnlyRoots`).

## Related Documentation

- [CoreHub Trust Model](/corehub/trust-model)
- [Plugin Storage & Path Jails](/plugins/storage-plugin)
- [Permissions Reference](/reference/permissions-reference)
