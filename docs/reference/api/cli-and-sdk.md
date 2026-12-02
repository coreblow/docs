---
title: "CLI Runtime, SDK Entry Points, TypeScript Types & Hooks API"
description: "CLI global flag/fetch contract, @coreblow/plugin-sdk contracts, CoreHub manifests, and internal/plugin lifecycle hook signatures."
read_when:
  - Inspecting TypeScript interfaces in @coreblow/plugin-sdk or HOOK.md/api.on() signatures
---

# CLI Runtime, SDK Entry Points, TypeScript Types & Hooks API

CLI global flag/fetch contract, @coreblow/plugin-sdk contracts, CoreHub manifests, and internal/plugin lifecycle hook signatures.

## CoreBlow CLI Reference

Complete technical reference for the `coreblow` command-line interface (`dist/entry.js`, lazy-loaded descriptors for minimal cold-start latency across all **59** active root commands).

### Global Options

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

### Runtime & System Fetch Card (`--fetch`)

Running `coreblow --fetch` renders a compact runtime telemetry card (with optional `--json` machine output) reporting:

- **OS & Host:** Platform, OS version, CPU architecture, and hardware model/hostname.
- **CoreBlow & Runtime:** Installed release version and `CoreFlow AI Gateway`.
- **Model:** Configured primary model (`not configured` on clean unconfigured installs until selected via `coreblow model` or `coreblow models set`).
- **Agents, Providers & Memory:** Configured agent count, detected providers (from config or shell env), and active SQLite memory slot (`SQLite (memory-core)` by default).
- **Status:** Live local Gateway port probe (`Gateway Online (:18789)` or `Local (Gateway offline)`).

```bash
# Render the ANSI runtime fetch card
coreblow --fetch

# Emit structured fetch telemetry as JSON
coreblow --fetch --json
```

### Headless & Interactive Execution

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

### CoreFlow, Security & Sandboxes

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

## SDK Reference (@coreblow/plugin-sdk)

`@coreblow/plugin-sdk` (`src/plugin-sdk/` and `packages/plugin-sdk/`) publishes **`439` modular subpath exports** (`coreblow/plugin-sdk/*`), allowing plugins to import narrowly scoped contracts and utilities without bundling unnecessary dependencies.

### Common Subpath Categories (`coreblow/plugin-sdk/*`)

| Subpath / Pattern | Responsibility |
| :--- | :--- |
| `coreblow/plugin-sdk/core` | Core `CoreBlowPluginApi`, logger, and config types |
| `coreblow/plugin-sdk/plugin-entry` | `definePluginEntry` helper and clean plugin initialization wrappers |
| `coreblow/plugin-sdk/channel-*` | Channel adapter contracts, pairing guards, and inbound/outbound pipelines |
| `coreblow/plugin-sdk/provider-*` | Inference provider interfaces, usage accounting, and streaming adapters |
| `coreblow/plugin-sdk/browser-runtime` | Browser configuration and runtime helper facades |
| `coreblow/plugin-sdk/<channel>` | Per-channel public helper facade (`discord`, `slack`, `telegram`, etc.) |

Inspect live subpath exports inside `package.json` `exports` or run `coreblow plugins doctor` to verify import boundary rules across all extensions.

## Types Reference

Summary of foundational TypeScript interfaces exported across `@coreblow/plugin-sdk` and CoreBlow extension contracts.

### Core Plugin & App Store Contracts

- **`CoreBlowPluginApi`**: Provides `id`, `config`, `logger`, `registerTool`, `registerCommand`, `registerChannel`, `registerGatewayMethod`, `registerHttpRoute`, and `on`.
- **`CoreHubAppManifest` (`src/plugins/app-store-contract.ts`)**: `id`, `version`, `minGatewayVersion`, `capabilities: CoreHubCapability[]`, `publisher: CoreHubPublisherInfo`, `hotReloadSafe: boolean`, and `integrity: string`.
- **`CoreHubCapability`**: `"network" | "filesystem" | "shell" | "credentials" | "webhook"`.
- **`PluginPerfSnapshot` & `SystemPerfReport` (`src/plugins/perf-monitor.ts`)**: Typed discovery, hook p95/p99 latency, and memory telemetry reports.

### Hook & Interactive UI Contracts

- **`PluginHookName` (`src/plugins/types.ts`)**: Typed union covering `before_prompt_build`, `llm_input`, `llm_output`, `agent_end`, `subagent_ended`, compaction, and message lifecycle events.
- **`ChatNativePluginView` & `RenderedChatNativeView`**: Typed card/action schema rendering safely into `markdownCard` (`markdown_card`), `cockpitHtmlSnippet` (`cockpit_html`), and `structuredBlocks` (`channel_blocks`).

## Hooks Reference

Canonical catalog of hook names, contexts, and registration patterns in `src/hooks/internal-hooks.ts` and `src/plugins/types.ts`.

### Plugin Lifecycle Hook Signatures

| Hook Name | Stage | Capabilities |
| :--- | :--- | :--- |
| `before_prompt_build` | Prompt construction | Return `{ appendSystemContext }` or prepend dynamic instructions safely |
| `llm_input` | Pre-inference | Inspect normalized prompt, provider, model, and session metadata |
| `llm_output` | Post-inference | Capture completion payloads, token counts, and timing metrics |
| `agent_end` | Turn completion | Trigger async trajectory logging, metrics flush, or cleanup |
| `subagent_ended` | Child turn completion | Aggregate child outcomes back to parent coordinator |

### Internal Workspace Hooks (`HOOK.md`)

| Event Type & Action | Context Payload |
| :--- | :--- |
| `agent:bootstrap` | `workspaceDir`, `bootstrapFiles`, `cfg`, `sessionKey`, `agentId` |
| `gateway:startup` | `cfg`, `deps`, `workspaceDir` |
| `message:received` | `from`, `content`, `channelId`, `accountId`, `conversationId`, `messageId` |
| `message:sent` | `to`, `content`, `success` |

Manage workspace hooks from the terminal anytime with `coreblow hooks list`, `coreblow hooks check`, and `coreblow hooks enable <name>`.

## Related Documentation

- [Plugin SDK & 439 Subpaths](/developer-guide/plugins/sdk-and-subpaths)
- [CLI Overview](/cli)
