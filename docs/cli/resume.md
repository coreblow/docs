---
title: coreblow resume
description: Clear global Emergency Stop and resume autonomous agent execution.
---

# coreblow resume

Clear CoreBlow's global **Emergency Stop** state created by [`coreblow pause`](/cli/pause) and allow autonomous agent execution to resume.

## Usage

```bash
coreblow resume [options]
coreblow resume --help
```

## Options

| Flag | Description |
| --- | --- |
| `--json` | Output state transition as JSON (default: `false`) |
| `-h, --help` | Display help for command |

## Examples

```bash
# Clear Emergency Stop and resume normal execution
coreblow resume

# Emit JSON confirmation for automation
coreblow resume --json
```

## Related

- [coreblow pause](/cli/pause)
- [coreblow status](/cli/status)
- [coreblow security](/cli/security)
