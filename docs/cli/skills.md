---
title: coreblow skills
description: List, inspect, check, install, search, update, and curate CoreBlow bundled and workspace skills.
read_when:
  - Checking skill eligibility across binaries and environment keys
  - Searching CoreHub skills or previewing EvoLoop skill curation (--dry-run)
---

# coreblow skills

Manage CoreBlow's bundled skills (`53` built-in), CoreHub-installed workspace skills, eligibility checks, and EvoLoop automated skill lifecycle curation.

## Usage

```bash
coreblow skills [options] [command]
coreblow skills --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `list` | List all available skills (`--eligible`, `-v/--verbose`, `--json`) |
| `check` | Check which skills are ready vs missing binary/env requirements |
| `info <slug>` | Show detailed metadata and frontmatter for a skill |
| `search <query>` | Search CoreHub skills |
| `install <slug>` | Install a skill from CoreHub into the active workspace (`--version`, `--force`) |
| `update` | Update CoreHub-installed skills in the active workspace |
| `curate` | Run or preview inactivity-based lifecycle curation (`--dry-run`, `--force`, `--json`) |

## Examples

```bash
# List all skills that are currently eligible to run
coreblow skills list --eligible

# Check skill requirements across the workspace
coreblow skills check

# Search and install a skill from CoreHub
coreblow skills search deployment
coreblow skills install deploy-checklist

# Preview EvoLoop skill lifecycle archival without modifying disk
coreblow skills curate --dry-run --json
```

## Failure & Recovery

| Failure Symptom | Likely Cause | Recovery Action |
| --- | --- | --- |
| Skill missing from eligible list | Required binary or environment key absent | Run `coreblow skills check` and `coreblow skills info <slug>` to see unmet requirements |
| Workspace skill overwrite blocked | Target skill already exists locally | Pass `--force` to `coreblow skills install <slug>` when intentionally upgrading |

## Related

- [EvoLoop Skills](/user-guide/tools-and-skills)
- [Slash Commands](/cli/slash-commands)
- [coreblow plugins](/cli/plugins)
