---
title: coreblow export-trajectory
description: Export a signed session execution trajectory bundle for auditing and verification.
---

# coreblow export-trajectory

Export a signed, verifiable execution trajectory bundle from a CoreBlow session store for compliance audits, offline review, or skill evaluation.

## Usage

```bash
coreblow export-trajectory [options]
coreblow export-trajectory --help
```

## Options

| Flag | Description |
| --- | --- |
| `--session-key <key>` | Target session key to export |
| `-o, --output <path>` | Output bundle file path |
| `--agent <id>` | Override target agent ID |
| `--store <path>` | Explicit session store file path |
| `--workspace <dir>` | Workspace directory for relative trajectory resolution |
| `--request-json-base64 <payload>` | Base64url-encoded JSON export request payload |
| `--json` | Output export metadata as JSON (default: `false`) |

## Examples

```bash
# Export the default session trajectory to a bundle file
coreblow export-trajectory --session-key agent:main:main --output ./trajectory.json

# Export for a specific agent and workspace with JSON summary output
coreblow export-trajectory \
  --agent ops \
  --session-key agent:ops:release \
  --workspace ./repo \
  --output ./release-trajectory.json \
  --json
```

## Related

- [coreblow sessions](/cli/sessions)
- [coreblow security](/cli/security)
- [coreblow backup](/cli/backup)
