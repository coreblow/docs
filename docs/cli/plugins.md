---
title: coreblow plugins
description: Install, verify, consent, inspect, rollback, update, and audit CoreBlow plugins and CoreHub packages.
read_when:
  - Installing, auditing, granting capability consent, or rolling back plugins
  - Inspecting CoreHub trust proofs or marketplace plugin entries
---

# coreblow plugins

Manage CoreBlow plugin packages, CoreHub App Store installs, capability consent, trust proofs, and marketplace integrations.

## Usage

```bash
coreblow plugins [options] [command]
coreblow plugins --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `list` | List discovered plugins |
| `inspect <id>` | Inspect detailed metadata, capabilities, and status for a plugin |
| `install <spec>` | Install a plugin or hook pack (local path, archive, npm spec, `corehub:<pkg>`, or `--marketplace`) |
| `uninstall <id>` | Uninstall a plugin |
| `update` | Update installed plugins and tracked hook packs |
| `enable <id>` / `disable <id>` | Enable or disable a plugin in `coreblow.json` |
| `consent <id>` | Inspect, `--grant <caps...>`, or `--revoke` capability consent for a plugin |
| `verify <id>` | Show recorded CoreHub trust proof (`--refresh`, `--json`) |
| `rollback <id>` | Roll back a plugin to a prior installed snapshot |
| `policy` | Show the active CoreHub plugin install policy |
| `marketplace` | Inspect compatible plugin marketplaces (`marketplace list --json`) |
| `doctor` | Report plugin load and dependency issues |

## Dependency Denylist Enforcement

During `coreblow plugins install`, CoreBlow validates both the plugin manifest (`package.json`) and extracted archive contents against a built-in dependency denylist before enabling or linking the plugin:

- Inspects `name`, `dependencies`, `optionalDependencies`, `peerDependencies`, and `overrides` (including `npm:` alias targets).
- Scans nested `node_modules` directories inside the package archive for blocked package names.
- Rejects installation with a `blocked_dependency` error if any disallowed package is detected.

## Examples

```bash
# List discovered plugins and verify a CoreHub package
coreblow plugins list
coreblow plugins verify my-plugin --refresh

# Install a plugin with pinned npm version and grant scoped consent
coreblow plugins install @scope/plugin --pin
coreblow plugins consent my-plugin --grant network filesystem

# Roll back an upgrade if needed
coreblow plugins rollback my-plugin
```

## Failure & Recovery

| Failure Symptom | Likely Cause | Recovery Action |
| --- | --- | --- |
| Install blocked with `blocked_dependency` | Manifest or nested `node_modules` matches dependency denylist | Inspect offending package in output and remove/replace unapproved dependency |
| Extension loaded but capabilities rejected | Missing operator capability consent (`network`, `filesystem`, `shell`, etc.) | Grant required scopes via `coreblow plugins consent <id> --grant <caps...>` |

## Related

- [coreblow doctor](/cli/doctor)
- [coreblow skills](/cli/skills)
- [CoreHub](/integrations/plugins)
