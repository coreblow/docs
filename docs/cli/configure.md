---
title: coreblow configure
description: Interactive configuration wizard for credentials, channels, Gateway, and agent defaults.
---

# coreblow configure

Launch CoreBlow's interactive configuration menu for updating credentials, channels, Gateway settings, skills, and agent defaults. Use `--section` to jump straight to one or more targeted configuration sections.

## Usage

```bash
coreblow configure [options]
coreblow configure --help
```

## Options

| Flag | Description |
| --- | --- |
| `--section <section>` | Configuration section to edit (repeatable). Choices: `workspace`, `model`, `web`, `gateway`, `daemon`, `channels`, `skills`, `health` |
| `-h, --help` | Display help for command |

## Examples

```bash
# Open the full interactive configuration wizard
coreblow configure

# Configure only model and workspace settings
coreblow configure --section model --section workspace

# Configure Gateway and daemon service settings
coreblow configure --section gateway --section daemon

# Configure inside an isolated profile
coreblow --profile staging configure --section channels
```

## Related

- [coreblow config](/cli/config)
- [coreblow onboard](/cli/onboard)
- [coreblow doctor](/cli/doctor)
