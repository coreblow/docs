---
title: Slash Commands
read_when:
  - Using interactive / commands in coreblow tui or Web Control UI Chat
  - Looking up Session, Context, Automation, Info, Configuration, Tools, or Exit slash commands and aliases
description: Canonical reference for all 89 CoreBlow slash commands across Session, Context, Background & Automation, Info, Configuration, Tools & Skills, and Exit categories plus 54 bundled skills and Ink TUI keybindings.
---

# Slash Commands

CoreBlow defines **89 canonical slash commands** in `src/tui/slash-registry.ts` (`COREBLOW_SLASH_COMMANDS`) shared across the Ink TUI (`tui`), Web Control UI (`web`), and Gateway `commands.list` (`gateway`). Typing `/` in the TUI composer opens live autocomplete across all canonical commands and **54 bundled skills** (plus workspace skills), and `/help [page|skills|filter]` or `Ctrl+K` (`/palette`) searches the full command catalog interactively.

## Session Commands (22)

| Command | Aliases | Arguments | Surfaces | Description |
| --- | --- | --- | --- | --- |
| `/new` | `/reset` | `[name]` | `tui`, `web`, `gateway` | Start a fresh session with empty transcript |
| `/clear` | — | — | `tui`, `web`, `gateway` | Clear transcript and reset active session |
| `/redraw` | — | — | `tui` | Clear and repaint the terminal viewport |
| `/history` | — | `[count]` | `tui`, `web` | Show recent conversation turns from the active session |
| `/export` | `/save` | `[md\|json\|html] [path] [redact]` | `tui`, `web` | Export current session transcript to Markdown, JSON, or HTML |
| `/retry` | — | — | `tui`, `web` | Re-send the previous user turn to regenerate a reply |
| `/prompt` | `/compose` | — | `tui` | Compose a multi-line prompt in your external editor (`$EDITOR`) |
| `/undo` | — | `[count]` | `tui` | Undo the most recent turn or file checkpoint |
| `/rewind` | — | `[step\|fork <n>]` | `tui` | Open checkpoint rewind modal to restore code, chat, both, or fork |
| `/title` | — | `[name]` | `tui`, `web` | Set or inspect the title of the active session |
| `/handoff` | — | `<platform>` | `tui`, `gateway` | Hand off the current session context to another connected surface |
| `/branch` | `/fork` | `[--here] [name]` | `tui`, `web` | Branch the current session into a new independent timeline |
| `/worktree` | — | `[new\|list\|prune] [name]` | `tui` | Create, list, or prune isolated Git worktrees for this repository |
| `/rollback` | — | `[checkpoint] [--all]` | `tui`, `gateway` | Restore a file edit checkpoint or list available checkpoints |
| `/backup` | — | `[snapshot\|list\|restore\|export\|import]` | `tui` | Create, verify, or manage CoreBlow configuration and state backups |
| `/stop` | — | — | `tui`, `web`, `gateway` | Abort the active generation run immediately |
| `/discard` | — | — | `tui` | Discard an interrupted or pending recovery turn |
| `/pause` | — | `[reason\|off]` | `tui`, `gateway` | Pause or resume automated CoreBlow execution and background triggers |
| `/review` | — | `[instructions]` | `tui`, `web` | Run a structured code review over current workspace changes |
| `/plan` | — | `[objective]` | `tui`, `web` | Create a structured implementation plan in `.coreblow/plans/<slug>.md` before editing |
| `/resume` | `/sessions` | `[id\|query\|all\|full\|search]` | `tui`, `web` | Resume or browse saved sessions |
| `/desktop` | — | — | `tui` | Launch CoreBlow Studio desktop |

## Context Commands (3)

| Command | Aliases | Arguments | Surfaces | Description |
| --- | --- | --- | --- | --- |
| `/compact` | `/compress` | `[here [n]\|focus\|--preview]` | `tui`, `web`, `gateway` | Compact conversation history while preserving key rules and facts |
| `/status` | — | — | `tui`, `web`, `gateway` | Show active model, backend, session, and gateway status |
| `/context` | `/ctx` | `[all]` | `tui`, `web`, `gateway` | Inspect current context window utilization, compression stats, throughput, and token breakdown |

## Background & Automation Commands (11)

| Command | Aliases | Arguments | Surfaces | Description |
| --- | --- | --- | --- | --- |
| `/bg` | — | `<prompt>` | `tui`, `web`, `gateway` | Run a task asynchronously in a background session |
| `/btw` | — | `<question>` | `tui`, `web`, `gateway` | Ask a side question without interrupting active context (`chat.side_result`) |
| `/agents` | `/tasks` | `[list\|status]` | `tui`, `web`, `gateway` | List running background agents and active subagent tasks |
| `/agent` | — | `[id]` | `tui`, `gateway` | Inspect or route CoreFlow War Room squad roles |
| `/journey` | `/learning`, `/memory-graph` | `[days]` | `tui`, `web` | View learning timeline, distilled insights, and memory graph |
| `/queue` | `/q` | `[prompt\|list\|edit\|rm\|move\|clear]` | `tui`, `gateway` | Manage queued follow-up prompts or queue delivery policy |
| `/steer` | `/s` | `<prompt>` | `tui`, `gateway` | Steer the active run or a subagent with live instructions |
| `/goal` | — | `[objective\|status\|draft\|clear\|show\|add\|remove\|subgoals\|gate add\|pause\|resume\|wait\|unwait]` | `tui`, `web`, `gateway` | Set, inspect, or update a persistent CoreFlow `/goal` contract |
| `/refine` | — | `[focus]` | `tui`, `web` | Distill lessons and reusable patterns from recent sessions |
| `/loop` | — | `[interval] <prompt>` | `tui` | Run a recurring prompt loop inside the active session |
| `/moa` | — | `<prompt>` | `tui`, `web` | Synthesize an answer using multiple models in parallel |

## Info Commands (17)

| Command | Aliases | Arguments | Surfaces | Description |
| --- | --- | --- | --- | --- |
| `/whoami` | — | — | `tui`, `web`, `gateway` | Show active user identity, sender id, and workspace binding |
| `/profile` | — | `[name]` | `tui` | Inspect active CoreBlow runtime profile and config paths |
| `/diff` | — | `[staged\|all\|session] [--stat] [path...]` | `tui` | View uncommitted workspace git diff |
| `/help` | — | `[page\|skills\|filter]` | `tui`, `web`, `gateway` | Show available slash commands, pages, and installed skills |
| `/palette` | — | — | `tui` | Open the interactive fuzzy command palette (`Ctrl+K`) |
| `/usage` | `/cost` | `[reset [--force]]` | `tui`, `web`, `gateway` | View session token usage and estimated cost |
| `/auth` | `/keys` | — | `tui` | View, add, remove, or reset API keys across all providers |
| `/setup` | — | — | `tui` | Run provider and UI setup wizard |
| `/insights` | — | `[days]` | `tui`, `web` | Inspect multi-day usage, cost, and session productivity analytics |
| `/bots` | `/channels`, `/platforms` | `[list\|pause\|resume]` | `tui` | Manage connected messaging channel plugins and live gateway status |
| `/copy` | — | `[number]` | `tui` | Copy last or numbered assistant reply to clipboard |
| `/paste` | — | — | `tui` | Attach an image or snippet from the system clipboard (`Alt+V`) |
| `/image` | — | `<path>` | `tui` | Attach a local image file to the next prompt |
| `/update` | — | `[check\|apply]` | `tui` | Check for or apply CoreBlow CLI updates |
| `/version` | — | — | `tui`, `web`, `gateway` | Show running CoreBlow version and runtime |
| `/debug` | — | `[show\|set\|unset\|reset\|local\|upload]` | `tui`, `gateway` | Inspect runtime debug overrides or generate a redacted diagnostic bundle |
| `/doctor` | — | — | `tui`, `web` | Run configuration, model, and workspace diagnostics |

## Configuration Commands (19)

| Command | Aliases | Arguments | Surfaces | Description |
| --- | --- | --- | --- | --- |
| `/config` | — | `[get\|set\|unset\|show]` | `tui`, `gateway` | Inspect or update persistent CoreBlow configuration values |
| `/model` | `/models` | `[provider/model\|reset] [--global\|--session]` | `tui`, `web`, `gateway` | Switch active model or open live model picker |
| `/personality` | — | `[name\|list\|reset]` | `tui`, `web` | Switch or inspect the active CoreBlow assistant persona |
| `/statusbar` | `/sb` | `[on\|off\|compact\|full\|battery\|indicator]` | `tui` | Toggle or customize the bottom status bar display |
| `/timestamps` | `/ts` | `[on\|off]` | `tui` | Toggle `[HH:MM]` message timestamps in the conversation transcript |
| `/verbose` | — | `[off\|on\|new\|all\|verbose]` | `tui`, `web`, `gateway` | Control tool output verbosity in the transcript |
| `/footer` | — | `[on\|off\|tokens\|full\|status]` | `tui`, `gateway` | Configure response usage and metadata footer display |
| `/yolo` | — | `[on\|off]` | `tui` | Toggle auto-approval execution mode (`permissionMode: "auto"`) for the active session |
| `/approvals` | — | `[manual\|smart\|off]` | `tui`, `gateway` | Configure tool and shell command approval policy |
| `/effort` | `/reasoning` | `<off\|low\|medium\|high\|max\|show\|hide\|full\|clamp> [--global]` | `tui`, `web`, `gateway` | Set model reasoning effort level and visibility |
| `/skin` | — | `[auto\|dark\|light\|ocean\|mono]` | `tui` | Switch the interactive TUI color skin and theme at runtime |
| `/mode` | — | `[basic\|pro]` | `tui` | Switch between Basic and Pro UI mode |
| `/voice` | — | `[on\|off\|tts\|status]` | `tui`, `gateway` | Configure voice input and text-to-speech playback |
| `/wake` | — | `[on\|off\|status]` | `tui`, `gateway` | Manage voice wake trigger phrases via Gateway |
| `/busy` | — | `[queue\|steer\|interrupt\|status]` | `tui`, `gateway` | Choose how new input behaves while CoreBlow is busy generating |
| `/autoprune` | — | `[on\|off\|later\|status]` | `tui` | Toggle automatic pruning of stale context and old sessions |
| `/sandbox` | — | — | `tui` | Configure OS-level shell sandbox mode |
| `/backend` | — | — | `tui` | Switch shell and tool execution backend |
| `/pool` | — | — | `tui` | Manage credential pool and failover |

## Tools & Skills Commands (16)

| Command | Aliases | Arguments | Surfaces | Description |
| --- | --- | --- | --- | --- |
| `/tools` | — | `[list\|enable\|disable] [name]` | `tui`, `web`, `gateway` | Inspect, enable, or disable active agent tools |
| `/toolsets` | — | `[profile]` | `tui`, `web` | Inspect or switch curated CoreBlow toolset profiles |
| `/skills` | — | `[filter]` | `tui`, `web`, `gateway` | List installed bundled and workspace skills |
| `/memory` | — | `[pending\|approve\|reject\|approval]` | `tui`, `web` | Review Cory dialectic memory and proposals (opens modal when run bare) |
| `/bundles` | — | `[list\|install\|info]` | `tui` | Browse or apply curated skill bundles |
| `/learn` | — | `<source>` | `tui`, `web` | Ingest documentation, notes, or files into CoreBlow learning memory |
| `/init` | — | `[notes]` | `tui` | Scan the repository and generate or refresh `AGENTS.md` instructions |
| `/cron` | `/schedule` | `[list\|add\|pause\|resume\|run]` | `tui` | Manage scheduled CoreFlow jobs |
| `/suggestions` | `/suggest` | `[accept\|dismiss\|catalog]` | `tui` | View recommended workflows and automation suggestions |
| `/blueprint` | `/bp` | `[list\|apply <name>]` | `tui` | Browse or scaffold reusable automation blueprints |
| `/curator` | — | `[status\|run\|pin\|archive\|list-archived]` | `tui`, `web` | Inspect or run automated skill curator lifecycle |
| `/kanban` | — | `[status\|board\|list\|add\|claim\|comment]` | `tui`, `web`, `gateway` | Inspect or update active CoreFlow Kanban board tasks |
| `/reload` | — | `[mcp\|skills\|all]` | `tui`, `gateway` | Hot-reload installed skills, MCP servers, or runtime configuration |
| `/browser` | — | `[connect\|disconnect\|status]` | `tui` | Connect, inspect, or control CoreBlow browser automation |
| `/mcp` | — | — | `tui`, `web` | List configured MCP servers and transports |
| `/plugins` | — | `[list\|info\|enable\|disable\|update\|auto-update]` | `tui` | Inspect and manage enabled CoreBlow plugins |

## Exit Commands (1)

| Command | Aliases | Arguments | Surfaces | Description |
| --- | --- | --- | --- | --- |
| `/exit` | `/quit` | `[--delete]` | `tui` | Exit CoreBlow TUI (optionally deleting the temporary session) |

## Interactive Ink TUI Keybindings & Capabilities

The Ink TUI (`src/tui/ink/CoreBlowApp.tsx` and `src/tui/ink/slash-dispatch.ts`) pairs the 89-command catalog with live navigation, editor, and Gateway forwarding shortcuts:

- **Fuzzy Command Palette (`Ctrl+K` / `/palette`)**: Opens `CommandPaletteModal` with live fuzzy subsequence and substring filtering across all canonical commands, aliases, and installed skills.
- **Session Picker (`Ctrl+P` / `/resume`)**: Opens the interactive session search and fork picker.
- **Prompt History (`Up` / `Down`)**: Steps through prior prompts in the session via `InputHistoryRing` while preserving any unsent draft.
- **Transcript Scrolling (`PageUp` / `PageDown` or `Shift+Up` / `Shift+Down`)**: Scrolls smoothly through the conversation history while staying pinned to the latest messages by default.
- **External Editor Compose (`Ctrl+G` / `/prompt` / `/compose`)**: Opens a temporary Markdown buffer in `$EDITOR` and loads the composed prompt back into the composer.
- **Clipboard Image Paste (`Alt+V` / `/paste`) & Local Images (`/image <path>`)**: Validates and attaches images as pending chips that are included on the next prompt turn.
- **Draft Stash (`Ctrl+S`) & Multi-Line Input (`Ctrl+J`, `Alt+Enter`, `\`+Enter)**: Stashes drafts in memory or inserts newlines without submitting.
- **Runtime Skins (`/skin <auto|dark|light|ocean|mono>`)**: Switches the Ink color palette live via `setActiveSkin` without restarting the TUI.
- **Permission Modes (`Shift+Tab`, `/yolo`, `/plan`, `/approvals`)**: Cycles `manual`, `acceptEdits`, `plan`, and `auto` modes with live enforcement in both Embedded and Gateway backends.
- **Gateway Slash Passthrough**: When connected to a CoreBlow Gateway, `GATEWAY_PASSTHROUGH_COMMANDS` (`/commands`, `/skill`, `/allowlist`, `/approve`, `/export-session`, `/tts`, `/whoami`, `/id`, `/session`, `/subagents`, `/acp`, `/focus`, `/unfocus`, `/kill`, `/activation`, `/send`, `/think`, `/thinking`, `/t`, `/fast`, `/elevated`, `/elev`, `/exec`, `/bash`, `/restart`, `/reason`) and any non-local slash command forward directly to the Gateway auto-reply router instead of failing locally.

## TUI Auth Modal Shortcuts

Running `/auth` (or `/keys`) in the TUI opens the unified credential view across `auth-profiles.json`, `models.providers`, credential pools, environment variables, and external CLIs:

- `a`: Add a credential via the provider setup wizard.
- `d` (or `Delete`): Remove a writable credential (read-only env vars and external CLI tokens show unset guidance).
- `c`: Reset cooldown or billing pause state across credentials.
- `Esc`: Close the modal.

## Dynamic Installed Skills (54 Bundled + Workspace)

Beyond the 89 canonical built-in commands, `loadInstalledSkillsMetadata` lazily scans `SKILL.md` frontmatter from CoreBlow's **54 bundled skills** plus active workspace directories (`skills/` and `.agents/skills/`, where workspace slugs override bundled slugs). Every discovered skill becomes directly invocable as `/<skill-name> [task]` with `[skill]` badges in autocomplete and `/help skills`.

```bash
# Filter installed skills inside the TUI
/skills docker

# Invoke an installed skill directly with task context
/github-pr Summarize open review comments on the current branch
```

## Related

- [Interactive TUI](/cli/tui)
- [CLI Guide](/cli)
- [coreblow skills](/cli/skills)
- [EvoLoop Skills](/user-guide/tools-and-skills)
