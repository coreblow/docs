---
title: coreblow completion
description: Generate and install shell completion scripts for zsh, bash, powershell, and fish.
---

# coreblow completion

Generate or install tab-completion scripts for `coreblow` across `zsh`, `bash`, `powershell`, and `fish`. For `zsh`, generated scripts guard `compdef` with `if (( $+functions[compdef] )); then ... fi`, so sourcing cached completion files during shell startup remains safe even if `compinit` runs later in your profile.

Shell completion lines written into profile files are tagged and cleaned atomically during `coreblow uninstall --keep-data`, `--full`, or `--all`.

## Usage

```bash
coreblow completion [options]
coreblow completion --help
```

## Options

| Flag | Description |
| --- | --- |
| `-s, --shell <shell>` | Target shell (`zsh`, `bash`, `powershell`, or `fish`; default: `zsh`) |
| `-i, --install` | Install completion script into the active shell profile |
| `--write-state` | Write completion scripts into `$COREBLOW_STATE_DIR/completions` instead of stdout |
| `-y, --yes` | Skip confirmation prompts (non-interactive; default: `false`) |
| `-h, --help` | Display help for command |

## Examples

```bash
# Print zsh completion script to stdout
coreblow completion --shell zsh

# Install bash completions non-interactively
coreblow completion --shell bash --install --yes

# Write completion scripts into the CoreBlow state directory
coreblow completion --write-state
```

## Related

- [CLI Guide](/cli)
- [coreblow setup](/cli/setup)
- [coreblow doctor](/cli/doctor)
