---
title: coreblow dashboard
description: Open the CoreBlow Web Control UI with your active Gateway credential.
---

# coreblow dashboard

Open the CoreBlow Web Control UI in your default browser pre-authenticated with your current Gateway credential, or print the tokenized URL for headless environments.

## Usage

```bash
coreblow dashboard [options]
coreblow dashboard --help
```

## Options

| Flag | Description |
| --- | --- |
| `--no-open` | Print the authenticated Control UI URL without launching a browser |
| `-h, --help` | Display help for command |

## Examples

```bash
# Open the Web Control UI in your browser
coreblow dashboard

# Print the Control UI URL on a headless server or SSH session
coreblow dashboard --no-open
```

## Related

- [coreblow gateway](/cli/gateway)
- [coreblow status](/cli/status)
- [Web UI](/user-guide/web-control-ui)
