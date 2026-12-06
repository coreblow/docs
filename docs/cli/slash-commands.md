---
title: Slash Commands
read_when:
  - Using interactive / commands in coreblow tui or Web Control UI Chat
  - Looking up Session, Model, CoreFlow, Memory, or System slash aliases
description: Canonical reference for all 37 CoreBlow slash commands across Session, Model, CoreFlow, Tools, and System categories plus dynamic installed skills.
---

# Slash Commands

CoreBlow defines **37 canonical slash commands** in `src/tui/slash-registry.ts` (`COREBLOW_SLASH_COMMANDS`) shared across the Ink TUI (`tui`), Web Control UI (`web`), and Gateway `commands.list` (`gateway`). Typing `/` in the TUI composer opens live autocomplete across all canonical commands and installed skills.

## Session Commands (10)

| Command | Aliases | Arguments | Surfaces | Description |
| --- | --- | --- | --- | --- |
| `/new` | `/reset` | `[session]` | `tui`, `web`, `gateway` | Start a fresh session with empty transcript |
| `/clear` | — | — | `tui`, `web`, `gateway` | Clear transcript and reset active session |
| `/resume` | `/sessions` | `[id\|query]` | `tui`, `web` | Resume or browse saved sessions |
| `/rewind` | — | `[step]` | `tui` | Open checkpoint rewind modal |
| `/rollback` | — | `[checkpoint]` | `tui`, `gateway` | Undo last file edit checkpoint |
| `/diff` | — | — | `tui` | View uncommitted workspace git diff |
| `/copy` | — | — | `tui` | Copy last assistant reply to clipboard |
| `/export` | — | `[md\|json] [path]` | `tui` | Export current session transcript to Markdown or JSON |
| `/btw` | — | `<question>` | `tui`, `web`, `gateway` | Ask a side question without interrupting active context |
| `/exit` | `/quit` | — | `tui` | Exit CoreBlow TUI |

## Model & Runtime Control Commands (12)

| Command | Aliases | Arguments | Surfaces | Description |
| --- | --- | --- | --- | --- |
| `/model` | `/models` | `[provider/model]` | `tui`, `web`, `gateway` | Switch active model or open live model picker |
| `/effort` | `/reasoning` | `<off\|low\|medium\|high\|max>` | `tui`, `web`, `gateway` | Set model reasoning effort level |
| `/setup` | — | — | `tui` | Run provider and UI setup wizard |
| `/status` | — | — | `tui`, `web`, `gateway` | Show active model, backend, session, and gateway status |
| `/context` | — | — | `tui`, `web`, `gateway` | Inspect current context window utilization |
| `/compact` | — | `[focus]` | `tui`, `web`, `gateway` | Compact conversation history while keeping rules |
| `/usage` | `/cost` | — | `tui`, `web`, `gateway` | View session token usage and estimated cost |
| `/mode` | — | `[basic\|pro]` | `tui` | Switch between Basic and Pro UI mode |
| `/sandbox` | — | — | `tui` | Configure OS-level shell sandbox mode |
| `/backend` | — | — | `tui` | Switch shell and tool execution backend |
| `/auth` | `/keys` | — | `tui` | View, add, remove, or reset API keys across all providers |
| `/pool` | — | — | `tui` | Manage credential pool and failover |

## CoreFlow Orchestration Commands (5)

| Command | Aliases | Arguments | Surfaces | Description |
| --- | --- | --- | --- | --- |
| `/goal` | — | `[objective\|status\|draft\|clear]` | `tui`, `web`, `gateway` | Set or inspect persistent CoreFlow `/goal` contract |
| `/plan` | — | `[objective]` | `tui`, `web` | Create a structured implementation plan before editing |
| `/agent` | — | `[id]` | `tui`, `gateway` | Inspect or route CoreFlow War Room squad roles |
| `/kanban` | — | `[status\|board]` | `tui`, `web`, `gateway` | Inspect active CoreFlow Kanban board tasks |
| `/cron` | `/schedule` | — | `tui` | Manage scheduled CoreFlow jobs |

## Tools, Memory, Channels & Extensibility Commands (6)

| Command | Aliases | Arguments | Surfaces | Description |
| --- | --- | --- | --- | --- |
| `/bots` | `/channels` | — | `tui` | Manage connected messaging channel plugins |
| `/memory` | — | — | `tui`, `web` | Review Cory dialectic memory and proposals |
| `/skills` | — | `[filter]` | `tui`, `web`, `gateway` | List installed bundled and workspace skills |
| `/curator` | — | `[status\|run]` | `tui`, `web` | Inspect or run automated skill curator lifecycle |
| `/mcp` | — | — | `tui`, `web` | List configured MCP servers and transports |
| `/plugins` | — | — | `tui` | Inspect enabled and bundled CoreBlow plugins |

## System Commands (4)

| Command | Aliases | Arguments | Surfaces | Description |
| --- | --- | --- | --- | --- |
| `/doctor` | — | — | `tui`, `web` | Run configuration, model, and workspace diagnostics |
| `/desktop` | — | — | `tui` | Launch CoreBlow Studio desktop |
| `/version` | — | — | `tui`, `web`, `gateway` | Show running CoreBlow version and runtime |
| `/help` | — | `[filter]` | `tui`, `web`, `gateway` | Show available slash commands and skills |

## TUI Auth Modal Shortcuts

Running `/auth` (or `/keys`) in the TUI opens the unified credential view across `auth-profiles.json`, `models.providers`, credential pools, environment variables, and external CLIs:

- `a`: Add a credential via the provider setup wizard.
- `d` (or `Delete`): Remove a writable credential (read-only env vars and external CLI tokens show unset guidance).
- `c`: Reset cooldown or billing pause state across credentials.
- `Esc`: Close the modal.

## Dynamic Installed Skills (`53` Bundled + Workspace)

Beyond the 37 canonical built-in commands, `loadInstalledSkillsMetadata` lazily scans `SKILL.md` frontmatter from CoreBlow's **53 bundled skills** plus active workspace directories (`skills/` and `.agents/skills/`, where workspace slugs override bundled slugs). Every discovered skill becomes directly invocable as `/<skill-name> [task]` with `[skill]` badges in autocomplete.

```bash
# Filter installed skills inside the TUI
/skills docker

# Invoke an installed skill directly with task context
/github-pr Summarize open review comments on the current branch
```

## Gateway `commands.list` Sync & Legacy Extra Toggles

- **Gateway Sync:** Gateway-enabled commands (`surfaces` including `"gateway"`) synchronize with the Web Control UI and Gateway `commands.list` RPC alongside chat commands.
- **Additional Interactive Toggles (`src/tui/commands.ts`):** The TUI command parser also supports legacy quick toggles including `/commands`, `/agents`, `/session`, `/think <level>`, `/fast <status|on|off>`, `/verbose <on|off>`, `/elevated <on|off|ask|full>` (alias `/elev`), `/activation <mention|always>`, `/abort`, and `/settings`.

## Related

- [Interactive TUI](/cli/tui)
- [CLI Guide](/cli)
- [coreblow skills](/cli/skills)
- [EvoLoop Skills](/user-guide/tools-and-skills)
