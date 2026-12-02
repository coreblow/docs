---
title: coreblow config
description: Non-interactive configuration helpers (get, set, unset, file, schema, validate).
read_when:
  - Reading, mutating, validating, or dry-running ~/.coreblow/coreblow.json in scripts
  - Binding SecretRefs cleanly with --ref-provider, --ref-source, and --ref-id
---

# coreblow config

Inspect, modify, and validate `~/.coreblow/coreblow.json` non-interactively using dot/bracket paths, SecretRef builders, or batch JSON operations. Running `coreblow config` without a subcommand launches guided setup.

## Usage

```bash
coreblow config [options] [command]
coreblow config --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `file` | Print the active configuration file path |
| `get <path>` | Read a config value by dot or bracket path (`--json` supported) |
| `set [path] [value]` | Set config values via direct value, SecretRef/provider builder, or batch JSON |
| `unset <path>` | Remove a config key by dot path |
| `schema` | Print the JSON Schema for `coreblow.json` |
| `validate` | Validate `coreblow.json` against the schema without starting the Gateway (`--json`) |

## Key Options (`config set` & Root)

| Flag | Description |
| --- | --- |
| `--section <section>` | Guided setup sections when invoked without a subcommand (repeatable) |
| `--strict-json` | Parse `value` strictly as JSON (error instead of raw string fallback) |
| `--dry-run` | Validate `config set` changes without writing `coreblow.json` |
| `--batch-file <path>` / `--batch-json <json>` | Apply a JSON array of set operations atomically |
| `--ref-provider <alias>` / `--ref-source <env\|file\|exec>` / `--ref-id <id>` | Configure a `SecretRef` binding cleanly without storing plaintext secrets |
| `--json` | Emit machine-readable JSON (`get`, `validate`) |

## Examples

```bash
# Print the active config path
coreblow config file

# Validate config before restarting the Gateway
coreblow config validate --json

# Set a scalar value with strict JSON typing
coreblow config set gateway.port 19001 --strict-json

# Bind a channel token to an environment variable SecretRef
coreblow config set channels.discord.token \
  --ref-provider default --ref-source env --ref-id DISCORD_BOT_TOKEN

# Preview a batch update without modifying disk (pass --allow-exec to probe exec SecretRefs)
coreblow config set --batch-file ./config-set.batch.json --dry-run
```

## Failure & Recovery

| Failure Symptom | Likely Cause | Recovery Action |
| --- | --- | --- |
| String interpreted wrong or coercion rejected | Unquoted complex JSON without `--strict-json` | Pass `--strict-json` alongside valid JSON literals (`coreblow config set ... --strict-json`) |
| `coreblow config validate` exits `1` | Schema typo, unknown key, or invalid SecretRef reference | Run `coreblow config schema` or `coreblow doctor` to pinpoint invalid path |

## Related

- [coreblow configure](/cli/configure)
- [coreblow secrets](/cli/secrets)
- [Configuration](/user-guide/configuration)
