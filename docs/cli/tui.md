---
title: coreblow tui
description: Complete guide to CoreBlow's Ink Terminal UI, automatic Gateway/EmbeddedTuiBackend fallback, keyboard shortcuts, input prefixes, and 13 interactive modals.
---

# coreblow tui (Interactive Terminal UI)

Open CoreBlow's full-screen **Ink Terminal UI (TUI)**. Bare `coreblow` and `coreblow chat` launch the exact same unified Ink TUI in an interactive terminal, while `coreblow tui` adds direct Gateway connection overrides and `--local` mode.

## Usage

```bash
coreblow tui [options]
coreblow tui --help
```

## Options

| Flag | Description |
| --- | --- |
| `--local` | Run directly with local `EmbeddedTuiBackend` without probing a Gateway (default: `false`) |
| `--url <url>` | Gateway WebSocket URL (defaults to `gateway.remote.url` or `ws://127.0.0.1:19496`) |
| `--token <token>` | Gateway credential (if required) |
| `--password <password>` | Gateway passphrase (if required) |
| `--session <key>` | Explicit session key to attach or resume (when omitted, each TUI launch creates an isolated `agent:main:tui:<8hex>` session) |
| `--thinking <level>` | Override initial reasoning effort level |
| `--message <text>` | Send an initial message immediately after connecting |
| `--history-limit <n>` | Maximum history entries to load (default: `"200"`) |
| `--timeout-ms <ms>` | Agent turn timeout in ms (defaults to `agents.defaults.timeoutSeconds`) |
| `--deliver` | Deliver assistant replies to configured channel targets (default: `false`) |
| `--go` | Launch the lightweight Go companion (`corechat`) instead of Node TUI (default: `false`) |

## Automatic Gateway vs `EmbeddedTuiBackend` Fallback

At startup (`resolveTuiBackend` in `src/tui/tui-backend.ts`):

1. If `--local` is passed, the TUI immediately initializes `EmbeddedTuiBackend` in-process with zero Gateway requirement.
2. Otherwise, it resolves your Gateway WebSocket URL and probes `/healthz` with an `800 ms` timeout.
3. If the Gateway responds (`status < 500`), the TUI connects over `GatewayChatClient` (displaying `Gateway :19496 [...]` or `Remote Node [...]` in the status bar).
4. If the Gateway is offline or unreachable, the TUI automatically falls back to `EmbeddedTuiBackend` so local interactive workflows never block.

## Complete Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `↑` / `↓` | Navigate slash-command autocomplete suggestions or modal lists |
| `Tab` | Complete the highlighted `/command` into the composer |
| `Enter` | Submit prompt, or run the highlighted slash command when autocomplete is open |
| `Esc` | Dismiss slash popup; step back or close active modal; abort active run if busy |
| `Esc×2` | Double-press `Esc` within `800 ms` on an empty composer to open Rewind (`/rewind`) |
| `Shift+Tab` | Cycle permission mode: `manual` -> `acceptEdits` -> `plan` -> `auto` |
| `Ctrl+L` | Open the interactive Model Picker modal (`/model`) |
| `Ctrl+P` | Open the Session Picker modal (`/sessions`) |
| `Ctrl+O` | Toggle tool execution output expand/collapse |
| `Ctrl+S` | Push non-empty composer text onto the Draft Stash stack, or pop when empty |
| `Ctrl+J` (or `\` + `Enter`) | Insert a literal newline for multi-line prompts |
| `Ctrl+C` | Close active modal -> clear non-empty composer -> exit on second press within `1.5 s` |
| `Ctrl+D` | Exit the TUI immediately |

Large multi-line pastes (`> 3` lines or `> 800` chars) automatically collapse into `[Pasted #N +M lines]` chips in the composer and expand cleanly upon submission.

## Composer Input Prefixes

| Prefix | Behavior |
| --- | --- |
| `/` | Opens live autocomplete across all canonical slash commands and installed skills. |
| `!command` | Runs a local shell command directly in `cwd` with zero LLM tokens (routed through the active execution backend / sandbox when enabled; blocks catastrophic patterns such as `rm -rf /`, `mkfs`, or raw block-device writes). |
| `@file:<path>` / `@file:<path>:<start>-<end>` / `@<path>` | Injects file contents (or a line range) directly into prompt context. Automatically blocks sensitive files (`.env*`, `*.pem`, `*.key`, `id_rsa*`, `.ssh/`, `.aws/`, `.coreblow/.env`), skips binary files, and refuses expansions exceeding 50% of the active context window. |
| `@folder:<dir>` | Injects a directory tree listing (up to 200 entries, excluding `node_modules`, `.git`, and `dist`). |
| `@diff` | Injects current uncommitted `git diff` output. |
| `@staged` | Injects currently staged `git diff --cached` output. |
| `@git:<N>` | Injects recent commit history (`git log -n N --oneline`, clamped between `1` and `10`). |
| `@lead`, `@coder`, `@researcher`, `@auditor`, `@verifier`, `@all` | Routes the prompt to a **CoreFlow** War Room specialist (or broadcasts to `@all`), preferring Gateway `/api/corehub/warroom/delegate` with automatic local coordinator fallback. |

## Session Isolation and Live Exec Approvals

- **Fresh session per TUI launch:** Omitting `--session` initializes an isolated `agent:main:tui:<8hex>` key (`resolveInitialTuiSessionKey` in `src/tui/ink/CoreBlowApp.tsx`) so concurrent or repeated TUI sessions never overwrite each other's transcript. Pass `--session <key>` on launch or press `Ctrl+P` (`/sessions` / `/resume`) to return to an earlier session.
- **Pending approval tool rows:** When a tool returns an `approval-pending` status, `ToolRow` renders `!` and `[approval required]` instead of a premature `✓` completion badge and truncates long target paths cleanly without colliding with badges or timings.
- **Gateway exec approval modal:** Gateway `exec.approval.requested` events matching the active session open `ApprovalModal` directly in the TUI and submit decisions through `exec.approval.resolve` (`1`/`o` Allow once, `2`/`s` Allow for this session, `3`/`a` Always allow pattern, `4`/`d`/`Esc` Deny, `Tab` add a steering comment).

## All 13 Interactive TUI Modals

| # | Modal | Trigger | Purpose & Esc/Back Behavior |
| :---: | :--- | :--- | :--- |
| 1 | `ModelPickerModal` | `/model` or `Ctrl+L` | Adaptive provider -> model picker preserving multi-segment prefixes (`openrouter/...`, `custom-.../...`); `←/→` reasoning effort, `s` session-only, `Enter` save default, `Esc` steps back or closes. |
| 2 | `FirstRunWizard` | `/setup` (or unconfigured first run) | 4-stage setup wizard (`mode_theme` -> `provider` -> `credentials` -> `model`). `Esc` steps back stage-by-stage before cancelling. |
| 3 | `HelpModal` | `/help` | Full searchable list of canonical slash commands and installed skills (`Esc`, `q`, or `Enter` closes). |
| 4 | `DiffView` | `/diff` | Inspects uncommitted workspace `git diff` (`Esc`, `q`, or `Enter` closes). |
| 5 | `RewindModal` | `/rewind` or `Esc×2` | Rewind file/chat state to a recorded checkpoint (`Enter` both, `c` code only, `m` chat only, `Esc` cancel). |
| 6 | `ApprovalModal` | Tool execution guard / Gateway `exec.approval.requested` | Interactive allow/deny/steering prompt (`1`/`o`, `2`/`s`, `3`/`a`, `4`/`d`/`Esc`, `Tab` comment). |
| 7 | `SessionPickerModal` | `/sessions`, `/resume`, or `Ctrl+P` | Browse and resume saved SQLite WAL / unified sessions (`Esc` closes). |
| 8 | `PoolModal` | `/auth`, `/keys`, or `/pool` | Manage credentials across all sources and failover state (`a` add, `d`/`Delete` remove writable, `c` reset cooldowns, `Esc` closes). |
| 9 | `MemoryModal` | `/memory` | Review **Cory** dialectic user model and pending memory proposals (`Esc` closes). |
| 10 | `SandboxModal` | `/sandbox` | Switch OS-level shell sandbox mode and persist to config (`Esc` closes). |
| 11 | `CronModal` | `/cron` or `/schedule` | Create, pause/resume, run, inspect logs, or delete scheduled CoreFlow jobs (`Esc` steps back from sub-views to jobs list, then closes). |
| 12 | `BotsModal` | `/bots` or `/channels` | Enable/disable channels, pair (`p`), test (`t`), and toggle Gateway channel mode (`g`) (`Esc` closes). |
| 13 | `BackendModal` | `/backend` | Switch execution backend target (`local`, `sandbox`, or remote node) (`Esc` closes). |

## Examples

```bash
# Launch TUI with automatic Gateway probe + EmbeddedTuiBackend fallback
coreblow tui

# Force local embedded backend (skip Gateway probe)
coreblow tui --local

# Launch TUI on a specific session and send an initial prompt
coreblow tui --session release-audit --message "Summarize @diff"
```

## Related

- [Slash Commands](/cli/slash-commands)
- [coreblow chat](/cli/chat)
- [coreblow model](/cli/model)
- [coreblow desktop](/cli/desktop)
