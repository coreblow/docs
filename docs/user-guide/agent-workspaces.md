---
title: Agent Workspaces & Bootstrap Files
description: Directory layout, canonical bootstrap files (AGENTS.md, SOUL.md, USER.md, TOOLS.md, IDENTITY.md, HEARTBEAT.md, MEMORY.md), size bounds, and workspace-state.json.
read_when:
  - Customizing agent instructions, persona, or workspace paths
  - Understanding how CoreBlow loads AGENTS.md, SOUL.md, and MEMORY.md safely
  - Inspecting files via the Web Control UI Workspace Drawer
---

# Agent Workspaces & Bootstrap Files

Every CoreBlow agent operates inside an isolated **workspace directory** (`DEFAULT_AGENT_WORKSPACE_DIR`, resolved cleanly per agent via `resolveDefaultAgentWorkspaceDir` in `src/agents/workspace.ts` and `agents.list[].workspace`), pairing user project code with declarative Markdown identity and memory files.

## Default Layout & State Tracking

By default, workspaces store operational state inside `.coreblow/workspace-state.json` (`WORKSPACE_STATE_VERSION = 1`) and recognize the canonical root Markdown files defined in `src/agents/workspace.ts`:

| File Constant | Filename | Purpose | When Loaded |
| --- | --- | --- | --- |
| `DEFAULT_AGENTS_FILENAME` | `AGENTS.md` | Operating rules, tool usage conventions, and repo workflow instructions | Standard turns (skipped under `--light-context`) |
| `DEFAULT_SOUL_FILENAME` | `SOUL.md` | Agent persona, tone, values, and behavioral boundaries | Standard turns |
| `DEFAULT_TOOLS_FILENAME` | `TOOLS.md` | Environment-specific tool notes, local endpoints, and CLI conventions | Standard turns |
| `DEFAULT_IDENTITY_FILENAME` | `IDENTITY.md` | Agent name, avatar, theme, and identity metadata | Standard turns |
| `DEFAULT_USER_FILENAME` | `USER.md` | Identity layer user profile (`charLimit: 1375` in Cory) | Standard turns |
| `DEFAULT_HEARTBEAT_FILENAME` | `HEARTBEAT.md` | Periodic proactive check directives for `HeartbeatRunner` | Heartbeat ticks & background wakeups |
| `DEFAULT_BOOTSTRAP_FILENAME` | `BOOTSTRAP.md` | First-run initialization instructions (auto-retired after initial setup) | First workspace boot |
| `DEFAULT_MEMORY_FILENAME` | `MEMORY.md` | Durable long-term Cory memory layer (`charLimit: 2200` summary + deep search) | Memory recall & scribe |

## Safety Bounds & Boundary Containment

- **Bootstrap File Cap (`MAX_WORKSPACE_BOOTSTRAP_FILE_BYTES`):** Individual bootstrap files are capped at **`2 MiB`** (`2 * 1024 * 1024` bytes) so accidentally checked-in binary blobs or massive logs never crash prompt assembly. Keep `AGENTS.md` and `SOUL.md` crisp (`<= 8 KB` recommended) to keep TTFT fast and token usage predictable.
- **Path Jail Enforcement (`src/security/safe-path.ts`):** All workspace file reads, edits, and browser previews resolve canonical `realpath` targets inside the configured workspace boundary, rejecting `../` traversal and external symlink escapes.
- **Cron Light Context (`--light-context`):** Scheduled background `coreblow cron` tasks can pass `--light-context` to skip full bootstrap file injection when executing self-contained probes.

## Live Workspace Inspection in Web Control UI

Inside the Control UI **Chat** tab (`chat`), the collapsible **Workspace Drawer** lets operators inspect workspace files live without switching to another editor:

- `workspace.files` scans up to `WORKSPACE_LIST_MAX_ENTRIES = 120` files at `WORKSPACE_LIST_MAX_DEPTH = 2`, automatically hiding `.git`, `node_modules`, `dist`, `.DS_Store`, `.cache`, and symlinks.
- `workspace.read` serves bounded read-only file previews capped at **`64 KB`** (`WORKSPACE_PREVIEW_MAX_BYTES`).

## Related Guides

- [Cory 4-Layer Memory & RAG](/user-guide/memory-and-rag)
- [Agents & Execution Lifecycle](/user-guide/agents-and-lifecycle)
- [File Formats & Bootstrap Templates](/reference/config/permissions-and-files)
