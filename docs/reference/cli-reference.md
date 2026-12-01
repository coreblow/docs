---
title: CoreBlow CLI Reference
description: Complete technical reference for CoreBlow v2.6.0 global flags, headless mode, fetch card, and runtime architecture.
---

# CoreBlow CLI Reference

Complete technical reference for the `coreblow` command-line interface (`dist/entry.js`, lazy-loaded descriptors for minimal cold-start latency across all **59** active root commands).

## Global Options

| Flag | Description |
| --- | --- |
| `-p, --print <prompt>` | Execute in headless mode (accepts piped stdin up to 10 MB, supports `--output-format text\|json\|stream-json`), print response to stdout, and exit. |
| `-c, --continue` | Resume the latest active session for the current working directory. |
| `-r, --resume [id]` | Resume a session by ID/query or open the interactive SQLite WAL + FTS5 session picker. |
| `--fetch` | Display the CoreBlow runtime & system fetch card (`--json` outputs structured JSON without ANSI art). |
| `--model <provider/model>` | Override the active model for headless or TUI launches. |
| `--backend <type>` | Select the execution backend per session. |
| `--container <name>` | Run the CLI inside a named Podman or Docker container (`COREBLOW_CONTAINER`). |
| `--dev` | Isolate config and state under `~/.coreblow-dev` with Gateway port shifted to `19001`. |
| `--profile <name>` | Isolate `COREBLOW_STATE_DIR` and `COREBLOW_CONFIG_PATH` under `~/.coreblow-<name>`. |
| `--log-level <level>` | Override global log level (`silent\|fatal\|error\|warn\|info\|debug\|trace`). |
| `--no-color` | Disable ANSI color sequences. |
| `-V, --version` | Output installed CoreBlow version (and build commit when available). |
| `-h, --help` | Display help for root or target command. |

## Runtime & System Fetch Card (`--fetch`)

Running `coreblow --fetch` renders a compact runtime telemetry card (with optional `--json` machine output) reporting:

- **OS & Host:** Platform, OS version, CPU architecture, and hardware model/hostname.
- **CoreBlow & Runtime:** Installed version (`v2.6.0`) and `CoreFlow AI Gateway`.
- **Model:** Configured primary model (`not configured` on clean unconfigured installs until selected via `coreblow model` or `coreblow models set`).
- **Agents, Providers & Memory:** Configured agent count, detected providers (from config or shell env), and active SQLite memory slot (`SQLite (memory-core)` by default).
- **Status:** Live local Gateway port probe (`Gateway Online (:18789)` or `Local (Gateway offline)`).

```bash
# Render the ANSI runtime fetch card
coreblow --fetch

# Emit structured fetch telemetry as JSON
coreblow --fetch --json
```

## Headless & Interactive Execution

```bash
# Headless diff review with structured JSON output
git diff | coreblow -p "Review these changes for security and edge cases" --output-format json

# Launch unified Ink TUI (auto-checks model readiness and launches onboarding if unconfigured)
coreblow

# Continue latest workspace session or launch interactive session picker
coreblow -c
coreblow -r

# Launch CoreBlow Studio Desktop or Go companion (corechat)
coreblow desktop --session latest
coreblow chat --go
```

## CoreFlow, Security & Sandboxes

```bash
# CoreFlow workflows, Kanban CAS tasks, and tracked commitments
coreblow flows list --json
coreblow kanban list
coreblow commitments list

# Global Emergency Stop controls
coreblow pause --reason "Maintenance window"
coreblow resume

# Local Docker (--read-only) and Cloud MicroVM sandboxes (daytona / e2b)
coreblow sandbox list --json
coreblow sandbox create --backend daytona --json
coreblow sandbox exec --backend daytona --session <id> -- "node -v"
coreblow sandbox destroy --backend daytona --session <id>
```

Cloud MicroVM providers (`daytona`, `e2b`) require `DAYTONA_API_KEY` or `E2B_API_KEY` and fail closed when unconfigured.

## Related

- [CLI Guide](/cli)
- [All 59 CLI Commands](/cli/commands)
- [Interactive TUI](/cli/tui)
- [Slash Commands](/tools/slash-commands)
