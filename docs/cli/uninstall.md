---
title: coreblow uninstall
description: Uninstall CoreBlow Gateway services, active state, Desktop artifacts, and shell entries while keeping CLI and sibling profiles safe.
read_when:
  - Uninstalling CoreBlow cleanly from macOS, Linux, or Windows
  - Removing CoreBlow Studio Desktop only with --gui
  - Wiping active state with --data without touching sibling profiles
  - Previewing uninstall targets safely with --dry-run
---

# coreblow uninstall

Remove CoreBlow Gateway OS services, active state and configuration, safe agent workspaces, CoreBlow Studio Desktop artifacts, OS caches, and CoreBlow-owned shell configuration entries while leaving the `coreblow` CLI package and steward-managed installations intact.

Before deleting state or workspaces (`--state`, `--workspace`, `--data`, `--all`, or `--full`), CoreBlow recommends creating a backup archive first:

```bash
coreblow backup create
```

## Usage

```bash
coreblow uninstall [options]
coreblow uninstall --help
```

## Modes and interactive flow

When you run `coreblow uninstall` with no mode or scope flags, CoreBlow prints a **Detected CoreBlow Components** summary covering your CLI install method, Gateway service status, active state directory, configured workspaces, sibling `$HOME/.coreblow-*` profiles, and Desktop targets, then prompts you to choose an uninstall mode:

1. **Keep data** (default): Removes the Gateway service, CoreBlow Desktop artifacts, and CoreBlow shell RC entries while preserving active state and workspaces.
2. **Full uninstall**: Removes the Gateway service, active state, safe workspaces, CoreBlow Desktop artifacts, OS caches, and CoreBlow shell RC entries.
3. **Custom scopes**: Lets you select individual components (`service`, `state`, `workspace`, `app`, `caches`, `shellRc`).
4. **Cancel**: Exits without changing files or services.

### Options

| Flag | Scope and behavior | Default |
| --- | --- | --- |
| `--full` | Full uninstall (`service`, `state`, safe `workspace`, `app`, `caches`, `shellRc`); preserves sibling `$HOME/.coreblow-*` profiles in `--yes` / `--non-interactive` mode | `false` |
| `--all` | Alias aligned with `--full` (`service`, `state`, safe `workspace`, `app`, `caches`, `shellRc`); preserves sibling profiles unless confirmed interactively | `false` |
| `--keep-data` | Remove Gateway service, CoreBlow Desktop app/data, bootstrap runtime artifacts (`runtime/node`, `install-receipt.json`, `.coreblow-bootstrap-complete`), and shell RC entries while preserving active user data, source checkouts, and workspaces | `false` |
| `--data` | Remove active state/config (`$COREBLOW_STATE_DIR` / `$HOME/.coreblow`) and OS cache directories while protecting `$COREBLOW_STATE_DIR/runtime/` and `$COREBLOW_STATE_DIR/src/`; preserves CLI, Desktop app, sibling profiles, and custom workspaces | `false` |
| `--gui` | Remove CoreBlow Studio Desktop app bundle, Electron `userData`, and `ai.coreblow.studio` artifacts only; preserves CLI and state | `false` |
| `--app` | Remove CoreBlow Studio Desktop targets (equivalent scope to `--gui`) | `false` |
| `--service` | Remove the background Gateway OS service (`launchd`, `systemd --user`, or Windows Scheduled Task) | `false` |
| `--state` | Remove active state, config, and linked OAuth credential directories | `false` |
| `--workspace` | Remove configured agent workspace directories (subject to custom workspace safety checks) | `false` |
| `--dry-run` | Preview removal and shell-cleanup actions without stopping services or modifying files | `false` |
| `--non-interactive` | Disable all prompts; requires `--yes` and at least one explicit mode or scope flag | `false` |
| `--yes` | Skip confirmation prompts | `false` |

You cannot combine `--data` with `--keep-data`; passing both exits with status `1`.

## Safety guardrails

### Whole-home and system-directory guard

Before deleting state or cache directories, CoreBlow validates every target against unsafe root, home, and system paths. Deletion is refused immediately if a target resolves to an empty path, a filesystem root (`/` or a Windows drive root), `$HOME`, `/Users`, `/home`, `/Applications`, `/System`, `/usr`, `/bin`, `/sbin`, `/etc`, `/var`, `/opt`, `/Library`, `C:\Users`, `C:\Windows`, `C:\Program Files`, `C:\Program Files (x86)`, or `C:\ProgramData`. If `COREBLOW_STATE_DIR` resolves to `$HOME` or any unsafe directory, `coreblow uninstall` prints an error and exits with status `1` before removing anything.

### Custom user workspace protection

When workspace removal is active (`--workspace`, `--all`, or `--full`), CoreBlow inspects every workspace directory configured under `agents.defaults.workspace` and `agents.list[].workspace`. If a workspace directory lies outside `$HOME/.coreblow*` (and outside the active safe state directory) or contains a `.git` directory or file:

- In `--yes` or `--non-interactive` mode, CoreBlow skips the directory automatically with a warning so your project repository is never deleted.
- In interactive mode, CoreBlow asks for explicit separate confirmation (default: preserve) before deleting it.

### Sibling named profiles protection

Named profiles created via `--profile <name>` or `--dev` live in sibling directories matching `$HOME/.coreblow-*` (such as `$HOME/.coreblow-dev`). During uninstall:

- In `--yes` or `--non-interactive` mode, sibling `$HOME/.coreblow-*` profiles are never deleted automatically; CoreBlow logs the preserved profiles and reminds you to target them individually with `--profile <name>`.
- In interactive `--full` or `--all` mode, CoreBlow prompts explicitly (default: No) before stopping per-profile services and removing sibling profile directories.

### Install-method and steward detection

CoreBlow resolves the real path of the running CLI entrypoint to detect how the CLI was installed (`dev-checkout`, `nix`, `docker`, `homebrew`, `pnpm-global`, `npm-global`, or `$HOME/.coreblow/src`). CoreBlow never deletes a local git checkout, `/nix/store/` tree, or container image, and prints the exact CLI removal command for your environment (for example `npm uninstall -g coreblow`, `pnpm remove -g coreblow`, or `brew uninstall coreblow`).

## Platform cleanup matrix

| Component | macOS | Linux | Windows |
| --- | --- | --- | --- |
| Gateway OS service (`--service`, `--keep-data`, `--full`, `--all`) | Runs `launchctl bootout` and `launchctl unload`, then moves the `.plist` to `$HOME/.Trash` | Stops, disables, and removes the `systemd --user` service unit | Stops and deletes the Gateway Scheduled Task |
| CoreBlow Desktop (`--gui`, `--app`, `--keep-data`, `--full`, `--all`) | `/Applications/CoreBlow.app`, `~/Library/Application Support/CoreBlow`, `~/Library/Application Support/@coreblow/desktop`, `~/Library/Caches/CoreBlow`, `~/Library/Caches/ai.coreblow.studio`, `~/Library/Logs/CoreBlow`, `~/Library/Saved Application State/ai.coreblow.studio.savedState`, `~/Library/HTTPStorages/ai.coreblow.studio`, `~/Library/WebKit/ai.coreblow.studio` (plus `/Applications/CoreBlow Studio.app` and `~/Library/Application Support/CoreBlow Studio` if present) | `$XDG_CONFIG_HOME/CoreBlow`, `$XDG_CONFIG_HOME/@coreblow/desktop` | `%APPDATA%\CoreBlow`, `%LOCALAPPDATA%\CoreBlow`, `%LOCALAPPDATA%\Programs\CoreBlow` |
| OS and XDG caches (`--data`, `--full`, `--all`) | `$XDG_CACHE_HOME/coreblow` (`~/.cache/coreblow`), `$XDG_DATA_HOME/coreblow` (`~/.local/share/coreblow`) | `$XDG_CACHE_HOME/coreblow` (`~/.cache/coreblow`), `$XDG_DATA_HOME/coreblow` (`~/.local/share/coreblow`) | `%LOCALAPPDATA%\coreblow\cache` |
| Bootstrap runtime (`--keep-data`, `--full`, `--all`) | Removes `$COREBLOW_STATE_DIR/runtime/node`, `install-receipt.json`, and `.coreblow-bootstrap-complete` (also removes `$COREBLOW_STATE_DIR/src` under `--full` / `--all`; preserved under `--data`) | Removes `$COREBLOW_STATE_DIR/runtime/node`, `install-receipt.json`, and `.coreblow-bootstrap-complete` (also removes `$COREBLOW_STATE_DIR/src` under `--full` / `--all`; preserved under `--data`) | Removes `%COREBLOW_STATE_DIR%\runtime\node`, `install-receipt.json`, and `.coreblow-bootstrap-complete` |
| Shell RC cleanup (`--keep-data`, `--full`, `--all`) | Atomic rewrite of `~/.zshrc`, `~/.zprofile`, `~/.bashrc`, `~/.bash_profile`, `~/.profile` preserving permissions | Atomic rewrite of `~/.zshrc`, `~/.zprofile`, `~/.bashrc`, `~/.bash_profile`, `~/.profile` preserving permissions | Not modified |

Shell RC cleanup removes only `# CoreBlow` and `# CoreBlow Completion` blocks, CoreBlow `PATH` lines, and completion `source` lines (`coreblow.zsh`, `coreblow.bash`, `coreblow completion`).

## Examples

```bash
# Preview a full uninstall without modifying files or stopping services
coreblow uninstall --full --dry-run --non-interactive --yes

# Remove Gateway service, Desktop app, and shell RC entries while keeping state
coreblow uninstall --keep-data

# Wipe only active state and OS caches (keeps CLI, Desktop app, and sibling profiles)
coreblow uninstall --data --yes

# Remove CoreBlow Studio Desktop and its local data only
coreblow uninstall --gui --yes

# Run a full unattended uninstall
coreblow uninstall --full --non-interactive --yes
```

### Sample `--dry-run` output

Running `COREBLOW_STATE_DIR=/tmp/coreblow-uninstall-dryrun coreblow uninstall --full --dry-run --non-interactive --yes` produces:

```text
Recommended first: `coreblow backup create`
[dry-run] remove gateway service
[dry-run] remove /tmp/coreblow-uninstall-dryrun
[dry-run] remove ~/.coreblow/workspace
[dry-run] remove /Applications/CoreBlow.app
[dry-run] remove ~/Library/Application Support/CoreBlow
[dry-run] remove ~/Library/Application Support/@coreblow/desktop
[dry-run] remove ~/Library/Caches/CoreBlow
[dry-run] remove ~/Library/Caches/ai.coreblow.studio
[dry-run] remove ~/Library/Logs/CoreBlow
[dry-run] remove ~/Library/Saved Application State/ai.coreblow.studio.savedState
[dry-run] remove ~/Library/HTTPStorages/ai.coreblow.studio
[dry-run] remove ~/Library/WebKit/ai.coreblow.studio
[dry-run] remove ~/.cache/coreblow
[dry-run] remove ~/.local/share/coreblow
[dry-run] clean CoreBlow entries in ~/.zshrc
Local git dev checkout detected — repository left untouched. If linked globally, run `pnpm unlink --global` or remove the symlink.
```

## Failure and recovery

| Symptom or error | Cause | Recovery |
| --- | --- | --- |
| `Non-interactive mode requires --yes.` | Passed `--non-interactive` without `--yes` | Re-run with `--yes` (for example `coreblow uninstall --full --non-interactive --yes`) |
| `Non-interactive mode requires explicit scopes (use --full or --all).` | Passed `--non-interactive --yes` with no mode or scope flag | Add an explicit flag such as `--full`, `--keep-data`, `--data`, `--gui`, or `--service` |
| `Cannot combine --data with --keep-data.` | Contradictory data-removal and data-preservation flags passed together | Pick either `--data` or `--keep-data` |
| `Refusing to remove unsafe state directory: ...` | `COREBLOW_STATE_DIR` resolves to `$HOME`, `/`, `/Users`, `/Applications`, or a system root | Point `COREBLOW_STATE_DIR` to a dedicated state folder (such as `$HOME/.coreblow`) or remove only `--service` / `--gui` |
| `Skipping custom user workspace ... (contains a user .git repository)` | Configured workspace lives outside `$HOME/.coreblow*` or contains a `.git` project | Remove that project folder manually only if you intentionally no longer need it |
| `coreblow` command still works after uninstall | `coreblow uninstall` intentionally leaves the CLI package installed | Run the printed package-manager removal command (`npm uninstall -g coreblow`, `pnpm remove -g coreblow`, `brew uninstall coreblow`, or `pnpm unlink --global`) |

## Related

- [coreblow backup](/cli/backup)
- [coreblow reset](/cli/reset)
- [coreblow gateway](/cli/gateway)
- [Desktop Studio](/user-guide/desktop-studio)
- [macOS Install](/getting-started/install/macos)
- [Linux Install](/getting-started/install/linux)
- [Windows Install](/getting-started/install/windows)
