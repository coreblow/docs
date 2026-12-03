---
title: "Agent, Admin, Memory & Search APIs"
description: "Agent turn/goal/Kanban RPCs, operator.admin Gateway & E-Stop routes, Cory SQLite hybrid search (/api/cory/*), and workspace file preview RPCs."
read_when:
  - Calling goals.*, kanban.*, config.*, workspace.files, or /api/cory/* endpoints
---

# Agent, Admin, Memory & Search APIs

Agent turn/goal/Kanban RPCs, operator.admin Gateway & E-Stop routes, Cory SQLite hybrid search (/api/cory/*), and workspace file preview RPCs.

## Agent API

The Agent API covers starting and steering agent turns, managing long-running CoreFlow goal contracts, coordinating Kanban task boards, and delegating tasks between federated CoreBlow Gateways over A2A.

### Interactive Turn & Session Methods

| Method | Scope | Purpose |
| :--- | :--- | :--- |
| `agent` | `operator.write` | Start an agent run against a session key |
| `agent.wait` | `operator.read` | Wait for an active `runId` to settle |
| `chat.send` | `operator.write` | Submit a prompt or attachment turn to a session |
| `chat.history` | `operator.read` | Fetch bounded message history (up to `128 KB` single-message cap) |
| `chat.abort` | `operator.write` | Abort an in-flight streaming run |
| `sessions.create` / `sessions.send` / `sessions.steer` / `sessions.abort` | `operator.write` | Manage subagent and headless worker sessions |

### CoreFlow Goals & Kanban RPCs

| Method | Scope | Purpose |
| :--- | :--- | :--- |
| `goals.list` / `goals.get` / `goals.draft` | `operator.read` | Inspect persistent `GoalContractStore` entries |
| `goals.set` / `goals.wait` / `goals.cancel` / `goals.command` | `operator.write` | Launch, supervise, or cancel autonomous `/goal` runs |
| `kanban.list` | `operator.read` | List tasks (`todo`, `in_progress`, `review`, `done`, `blocked`) |
| `kanban.create` / `kanban.claim` / `kanban.update` / `kanban.complete` | `operator.write` | Atomic CAS `claimLock` task orchestration |

### Agent-to-Agent (A2A) Federation

When the `a2a` extension is enabled alongside `tools.agentToAgent.enabled`, the Gateway mounts JSON-RPC 2.0 federation endpoints:

- `GET /.well-known/agent.json`: Publishes the host Agent Card descriptor.
- `POST /a2a`: Accepts `tasks/send`, `tasks/get`, and `tasks/cancel` JSON-RPC 2.0 requests (`256 KB` payload ceiling, `auth: "gateway"` with `trusted-operator` context, `A2ATaskStore` default `maxTasks = 1000`).

Outbound A2A calls enforce `assertSafeA2aUrl` (HTTPS-only, blocking loopback, `.local`, `.internal`, and private IPv4/IPv6 ranges against SSRF) and redact sensitive strings via `redactA2aOutboundText`.

## Admin API

The CoreBlow Admin API provides privileged control over Gateway configuration, secret reloading, execution approvals, emergency stops, paired devices, and CoreHub extension lifecycle.

### Required Scope

Administrative WebSocket RPC methods require `operator.admin` scope in the signed `connect` payload. Unclassified methods or callers lacking `operator.admin` receive `403` / permission errors by default.

### Core Administrative RPC Methods

| RPC Method | Description |
| :--- | :--- |
| `config.get` / `config.schema` | Read active configuration or JSON schema |
| `config.set` / `config.apply` / `config.patch` | Validate, mutate, and apply Gateway config |
| `secrets.reload` / `secrets.resolve` | Reload secret references without restarting |
| `exec.approvals.get` / `exec.approvals.set` | Inspect and manage host execution allowlists |
| `exec.approvals.node.get` / `exec.approvals.node.set` | Manage per-node execution approval policy |
| `sessions.patch` / `sessions.reset` / `sessions.delete` / `sessions.compact` | Mutate, compact, or remove session state |
| `agents.create` / `agents.update` / `agents.delete` / `agents.files.set` | Provision or modify agent definitions and files |
| `cron.add` / `cron.update` / `cron.remove` / `cron.run` | Create, trigger, and delete scheduled jobs |
| `update.run` | Trigger Gateway update workflow |
| `gateway.restart.request` | Request controlled Gateway daemon restart |

### CoreHub Control HTTP Endpoints

On the local HTTP control plane (`/api/corehub/*`), operator-authenticated endpoints manage microkernel governance:

- `GET /api/corehub/status`: Inspect active runtime, tier policy, and subsystem health.
- `POST /api/corehub/system/estop`: Toggle Emergency Stop across active tool and agent execution.
- `POST /api/corehub/checkpoints/rollback`: Roll back workspace state to a verified checkpoint.
- `POST /api/corehub/install`, `POST /api/corehub/activate`, `POST /api/corehub/consent`, `POST /api/corehub/rollback`: Manage CoreHub storefront packages and user consent gates.
- `GET /api/corehub/release/readiness`: Inspect sovereign release readiness checks.

## Memory API

CoreBlow includes Cory — its native hybrid Markdown + SQLite (`WAL` + `FTS5`) memory engine — exposing both Gateway HTTP endpoints under `/api/cory/*` and `/api/corehub/cory/*` as well as CLI commands via `coreblow memory`.

### Hybrid Search & Layer Inspection Endpoints

| Endpoint | Method | Purpose |
| :--- | :--- | :--- |
| `/api/cory/search` | `GET` | Execute hybrid BM25 + vector search across indexed memory |
| `/api/cory/layers` | `GET` | Inspect active Cory memory layers (`CoryMemoryLayer`) |
| `/api/cory/profile` | `GET` | Read synthesized user dialectic profile state |
| `/api/cory/files` | `GET`, `PUT`, `POST` | List or update Markdown memory files |
| `/api/cory/remember` | `POST` | Commit a new structured memory entry directly |
| `/api/cory/items/<id>` | `DELETE` | Remove an indexed memory item |
| `/api/cory/proposals/<id>` | `POST` | Approve or reject pending memory proposals |
| `/api/cory/wiki/compile` | `POST` | Compile Markdown notes into the structured knowledge wiki |

Alias paths under `/api/corehub/cory/*` mirror `/api/cory/*` for Web Control UI integration (`CoreHub` tab), alongside `GET /api/corehub/memory-wiki` and `POST /api/corehub/memory-wiki/scribe`.

### CLI Memory Indexing & Search

Operate and verify the SQLite memory index directly from the terminal:

```bash
# Rebuild or update the local memory index
coreblow memory index --force

# Run a hybrid semantic + lexical memory query
coreblow memory search "gateway trusted proxies configuration"
```

### Storage Guarantees

Cory maintains canonical Markdown files alongside SQLite WAL indexes so all memory remains human-readable, auditable, diffable, and exportable without proprietary lock-in.

## Search API

CoreBlow offers dedicated search surfaces across indexed Cory long-term memory, workspace files (`workspace.files` / `workspace.read`), Gateway logs, and cataloged commands/skills.

### Cory Hybrid Memory Search (`GET /api/cory/search`)

`/api/cory/search` (and alias `/api/corehub/cory/search`) executes combined SQLite `FTS5` lexical matching and dense vector similarity over indexed Markdown memory layers:

```bash
curl -sS -H "Authorization: Bearer $COREBLOW_GATEWAY_TOKEN" \
  "http://127.0.0.1:19496/api/cory/search?q=gateway+authentication&limit=10"
```

Use `coreblow memory search "<query>"` from the CLI to inspect scores and source chunks directly without crafting HTTP requests.

### Workspace File Discovery & Previews (WebSocket RPC)

Interactive clients such as the Web Control UI Workspace Drawer inspect workspace artifacts safely using two `operator.read` WebSocket methods:

- `workspace.files`: Walks the active agent workspace with strict bounds (`WORKSPACE_LIST_MAX_ENTRIES = 120`, `WORKSPACE_LIST_MAX_DEPTH = 2`), skipping `.git`, `node_modules`, `dist`, `.DS_Store`, `.cache`, and symlinks.
- `workspace.read`: Validates canonical containment (`openBoundaryFile`, `resolveBoundaryPath`) and returns file previews capped at `64 KB` (`WORKSPACE_PREVIEW_MAX_BYTES`).

### Catalog & History Search RPCs

- `commands.list`: Searches built-in slash commands and skill invocations (`surface: "tui" | "web" | "gateway"`, `includeSkills?: boolean`).
- `logs.tail`: Paginates and searches Gateway structured logs by severity and cursor.
- `sessions.list` & `chat.history`: Lists active session scopes and retrieves bounded turn history (`128 KB` per-message cap).

## Related Documentation

- [Gateway API Reference](/reference/api)
- [WebSocket & REST Reference](/reference/api/websocket-and-rest)
