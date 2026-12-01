---
title: Multi-Agent Architecture
description: Role-isolated War Room specialists (ROLE_ALLOWED_TOOLSETS), CoreFlow Kanban coordination, Commitments, FlowEngine, and Trajectory export.
---

# Multi-Agent Architecture

CoreBlow supports both lightweight subagent delegation inside single turns and structured multi-agent **CoreFlow** rooms (`src/agents/war-room/war-room-service.ts`), backed by persistent SQLite task boards, autonomous `/goal` loops, and end-to-end trajectory exports.

## Role-Isolated Specialist Toolsets (`ROLE_ALLOWED_TOOLSETS`)

Each participant in a CoreFlow room receives an explicit least-privilege tool boundary enforced at runtime:

| Role | Allowed Tools | Isolation Guarantee |
| :--- | :--- | :--- |
| `lead` | `read_file`, `search_files`, `list_dir`, `delegate`, `memory_search` | Coordinates decomposition without raw writes |
| `coder` | `read_file`, `write_file`, `patch`, `terminal`, `search_files`, `list_dir` | Implements scoped code edits and fixes |
| `researcher` | `web_search`, `web_fetch`, `read_file`, `search_files`, `memory_search` | Read-only research; cannot mutate files |
| `auditor` | `read_file`, `search_files`, `list_dir`, `memory_search` | Inspects security/diffs; cannot run shell commands |
| `verifier` | `read_file`, `search_files`, `terminal`, `list_dir` | Runs tests cleanly without arbitrary source edits |

## Commitments, Flows & Persistent Goals

- **Standing `/goal` Loop (`src/agents/goals/`)**: Tracks persistent objectives across restarts (`coreblow commitments`, `/goal`), evaluating `done` / `continue` / `wait` verdicts cleanly.
- **Commitments (`src/commitments/`)**: Extracts user and agent follow-ups asynchronously with cooldown protection (`TERMINAL_EXTRACTION_FAILURE_COOLDOWN_MS`) into local storage.
- **Interactive Flows (`src/flows/flow-engine.ts`)**: Executes deterministic multi-step dialogs (`FlowDefinition`, `FlowStep`, validators, and transforms).
- **Trajectory Export (`coreblow export-trajectory`)**: Compiles sanitized session + runtime execution bundles (`src/trajectory/export.ts`) capped at `250,000` events and `50 MB` per session file with secret redaction.

## Related Documentation

- [CoreFlow Orchestration](/concepts/war-room)
- [Agent Lifecycle Design](/design/agent-lifecycle)
- [Agents](/concepts/agents)
