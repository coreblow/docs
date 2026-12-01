---
title: coreblow health
description: Fetch live health status from the running CoreBlow Gateway.
---

# coreblow health

Query the running Gateway's health endpoint and report service readiness for scripting, monitoring, and local verification.

## Usage

```bash
coreblow health [options]
coreblow health --help
```

## Options

| Flag | Description |
| --- | --- |
| `--timeout <ms>` | Connection timeout in milliseconds (default: `"10000"`) |
| `--json` | Output JSON instead of text (default: `false`) |
| `--verbose` / `--debug` | Enable verbose connection logging |
| `-h, --help` | Display help for command |

## Examples

```bash
# Check Gateway health
coreblow health

# Machine-readable JSON output for CI or health probes
coreblow health --json

# Probe with a strict 2-second timeout
coreblow health --timeout 2000 --verbose
```

## Related

- [coreblow status](/cli/status)
- [coreblow gateway](/cli/gateway)
- [coreblow doctor](/cli/doctor)
