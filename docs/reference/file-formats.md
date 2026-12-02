---
title: File Formats Reference
description: On-disk Markdown, JSON5, SQLite WAL, and JSONL formats across ~/.coreblow/ and CoreBlow agent workspaces.
---

# File Formats Reference

CoreBlow prioritizes portable, transparent, human-inspectable file formats on local disk so operators can inspect, back up, audit, and migrate agent state with zero proprietary lock-in.

## Workspace & Curated Markdown Formats

| File | Encoding | Responsibility |
| :--- | :--- | :--- |
| `AGENTS.md`, `SOUL.md`, `IDENTITY.md`, `TOOLS.md`, `USER.md` | UTF-8 Markdown | Agent identity, persona rules, and workspace guidelines |
| `CONSTRAINTS.md` | UTF-8 Markdown | Immutable operational guardrails preserved across compactions |
| `daily/YYYY-MM-DD.md` | UTF-8 Markdown | Daily episodic session summaries and Key Decisions |
| `SKILL.md` | YAML frontmatter + Markdown | EvoLoop cognitive workflow blueprints (`v2`) |

## Control-Plane, Transcript & Index Formats

- **`coreblow.json` (JSON / JSON5)**: Primary configuration file supporting comments, trailing commas, and `${ENV_VAR}` substitution.
- **Session Transcripts (`*.jsonl`)**: Append-only JSON-lines turn histories under `~/.coreblow/sessions/` paired with redacted trajectory exports (`src/trajectory/export.ts`).
- **Gateway Logs (`gateway.log`)**: Structured JSONL runtime event stream tailed via `coreblow logs --follow` or WebSocket `logs.tail`.
- **SQLite WAL Indexes**: Disposable `FTS5` lexical + vector caches for Cory memory and transactional ledgers for `/goal` contracts (`GoalContractStore`) and CoreFlow Kanban (`kanban.db`).

## Related Documentation

- [Cory 4-Layer Memory](/user-guide/memory-and-rag)
- [Skill Format Reference](/reference/skill-format)
- [Config Format Specification](/reference/config-format)
