---
title: "Permissions, Filesystem Modes & File Format Schemas"
description: "Built-in RBAC role hierarchy, tool access profiles, 0600 file permission rules, Cory workspace files, SQLite stores, and SKILL.md V2 frontmatter spec."
read_when:
  - Auditing RBAC roles, tool profiles, state files, or SKILL.md V2 frontmatter
---

# Permissions, Filesystem Modes & File Format Schemas

Built-in RBAC role hierarchy, tool access profiles, 0600 file permission rules, Cory workspace files, SQLite stores, and SKILL.md V2 frontmatter spec.

## Permissions Reference

Reference matrix of RBAC roles, WebSocket scopes, tool execution profiles, and local state file permissions enforced by CoreBlow.

### Built-In RBAC Roles (`src/security/rbac-store.ts`)

| Role | Inherited Role | Granted Operator Scopes | Allowed RPC Patterns |
| :--- | :--- | :--- | :--- |
| `owner` | `admin` | `operator.admin`, `*` | `*` |
| `admin` | `operator` | `operator.read`, `operator.write`, `operator.approvals`, `operator.pairing` | `*` |
| `operator` | `viewer` | `operator.read`, `operator.write` | `agent.*`, `agents.*`, `chat.*`, `sessions.*`, `models.*`, `status`, `health` |
| `viewer` | `—` | `operator.read` | `status`, `health`, `logs.*`, `agents.list`, `sessions.list`, `models.list`, `channels.status`, `config.get` |

### Tool Access Profiles (`src/security/tool-profiles.ts`)

- `full`: Complete enabled toolset bounded by active approvals and sandboxes.
- `read-only`: Permits inspection (`web_search`, `session_status`, `read_file`) while blocking mutating/exec tools (`exec` denied).
- `no-exec`: Disables shell execution tools cleanly while keeping structured workspace/memory tools active.

### Filesystem Mode Requirements (`coreblow security audit`)

Sensitive security files — `<COREBLOW_STATE_DIR>/security/rbac.db`, `vault.enc`, `vault.key`, `~/.coreblow/coreblow.json`, and SHA-256 hash-chained audit logs — must remain owner-only (`0600` POSIX mode).

## File Formats Reference

CoreBlow prioritizes portable, transparent, human-inspectable file formats on local disk so operators can inspect, back up, audit, and migrate agent state with zero proprietary lock-in.

### Workspace & Curated Markdown Formats

| File | Encoding | Responsibility |
| :--- | :--- | :--- |
| `AGENTS.md`, `SOUL.md`, `IDENTITY.md`, `TOOLS.md`, `USER.md` | UTF-8 Markdown | Agent identity, persona rules, and workspace guidelines |
| `CONSTRAINTS.md` | UTF-8 Markdown | Immutable operational guardrails preserved across compactions |
| `daily/YYYY-MM-DD.md` | UTF-8 Markdown | Daily episodic session summaries and Key Decisions |
| `SKILL.md` | YAML frontmatter + Markdown | EvoLoop cognitive workflow blueprints (`v2`) |

### Control-Plane, Transcript & Index Formats

- **`coreblow.json` (JSON / JSON5)**: Primary configuration file supporting comments, trailing commas, and `${ENV_VAR}` substitution.
- **Session Transcripts (`*.jsonl`)**: Append-only JSON-lines turn histories under `~/.coreblow/sessions/` paired with redacted trajectory exports (`src/trajectory/export.ts`).
- **Gateway Logs (`gateway.log`)**: Structured JSONL runtime event stream tailed via `coreblow logs --follow` or WebSocket `logs.tail`.
- **SQLite WAL Indexes**: Disposable `FTS5` lexical + vector caches for Cory memory and transactional ledgers for `/goal` contracts (`GoalContractStore`) and CoreFlow Kanban (`kanban.db`).

## Skill Format Reference

CoreBlow skills live in directory bundles containing a `SKILL.md` file with structured YAML frontmatter and concise Markdown execution instructions, managed cleanly by EvoLoop (`src/learning/dop-skill-distiller.ts`).

### Canonical `SKILL.md` V2 Anatomy

```markdown
---
name: api-contract-check
description: Validate HTTP schemas, OpenAPI specs, and scope boundaries before commits.
version: 1.0.2
locked: false
status: verified_active
tags: [api, testing]
---

### Trigger & Prerequisites

Run whenever gateway routes or RPC method scopes change.

### Instructions

1. Verify `METHOD_SCOPE_GROUPS` covers every newly added WebSocket method.
2. Run repository unit tests and typecheck before reporting completion.
```

### Metadata & Fitness Fields

| Field | Type | Semantics |
| :--- | :--- | :--- |
| `name` | `string` | Kebab-case skill slug used for discovery and `/slug` invocation |
| `description` | `string` | Concise matcher summary evaluated during pre-LLM skill selection |
| `version` | `string` | Semantic version bumped automatically on EvoLoop refinements |
| `locked` | `boolean` | When `true`, raises `SKILL_LOCKED` to block auto-overwrites or rollbacks |
| `status` | `SkillLifecycleStatus` | `candidate`, `canary`, `verified_active`, `deprecated`, or `quarantined` |

Metrics (`invocations`, `successes`, `wilsonScore` with `z = 1.28`) persist in `~/.coreblow/skills/fitness-ledger.json` alongside `.revisions/` history and Curator archive snapshots.

## Related Documentation

- [Security Architecture](/guides/security)
- [Agent Workspace Templates](/reference/templates/AGENTS)
