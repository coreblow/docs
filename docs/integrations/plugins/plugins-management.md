---
title: Managing Plugins, Capability Consent & Rollbacks
description: Install, inspect, verify, grant scoped permissions, and roll back CoreBlow plugins and CoreHub packages via CLI and Web Control UI.
read_when:
  - Installing or updating third-party plugins safely with coreblow plugins
  - Granting or revoking plugin permissions (network, filesystem, shell, credentials, webhook)
  - Rolling back broken plugin updates or troubleshooting blocked_dependency errors
---

# Managing Plugins, Capability Consent & Rollbacks

CoreBlow installs executable **Tier A plugins** inside isolated workspace boundaries guarded by dependency denylist scanning, SHA-256 artifact checks, and explicit capability consent (`CapabilityConsentLedger`).

## Installing & Enabling Plugins

```bash
# Search catalog or inspect installed extensions
coreblow plugins list
coreblow plugins inspect <plugin-id>

# Install an npm spec (pinned) or CoreHub archive
coreblow plugins install @scope/plugin --pin
coreblow plugins install corehub:<pkg>

# Enable or disable inside ~/.coreblow/coreblow.json
coreblow plugins enable <plugin-id>
coreblow plugins disable <plugin-id>
```

You can also browse CoreHub entries, review permission declarations (`isCoreHubCapability`), approve consent, and roll back installations visually from the **CoreHub** (`coreHub`) tab in the [Web Control UI](/user-guide/web-control-ui).

## Granting Capability Consent (`coreblow plugins consent`)

Plugins cannot exercise sensitive capabilities silently. Grant or revoke specific capabilities explicitly:

```bash
# Grant explicit scopes cleanly
coreblow plugins consent <plugin-id> --grant network filesystem

# Revoke all active capability grants
coreblow plugins consent <plugin-id> --revoke
```

## Auditing, Trust Proofs & Rollbacks

```bash
# Verify recorded CoreHub trust proof against upstream metadata
coreblow plugins verify <plugin-id> --refresh --json

# Run full plugin dependency and configSchema diagnostics
coreblow plugins doctor

# Restore the prior known-good plugin snapshot
coreblow plugins rollback <plugin-id>
```

## Failure & Recovery

| Failure Symptom | Likely Cause | Recovery Action |
| --- | --- | --- |
| `blocked_dependency` during install | Archive or nested `node_modules` includes banned package (e.g. `plain-crypto-js`) | Reject package or contact publisher; check `coreblow plugins policy` |
| Plugin loads but actions fail with missing consent | Capability not granted in `CapabilityConsentLedger` | Grant explicitly with `coreblow plugins consent <id> --grant <caps...>` |
| Post-upgrade regression or crash | Broken new plugin version | Roll back immediately via `coreblow plugins rollback <id>` |

## Related Documentation

- [Plugins & CoreHub Overview](/integrations/plugins)
- [CoreHub Trust Model & Signed Downloads](/integrations/plugins/corehub-trust-and-artifacts)
- [Plugin Development Guide](/developer-guide/plugins/overview)
