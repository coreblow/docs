---
title: "Filesystem, Document Extraction & SQLite Tools"
description: "Native filesystem manipulation (read_file, patch, multi_patch, archive_ops, pdf_extract) and safe SQLite database inspection tools."
read_when:
  - Editing files safely with CheckpointManager backups
  - Querying SQLite WAL databases cleanly from agents
---

# Filesystem, Document Extraction & SQLite Tools

Native filesystem manipulation (read_file, patch, multi_patch, archive_ops, pdf_extract) and safe SQLite database inspection tools.

## File Operations & Document Extraction Tools

CoreBlow's filesystem toolset balances expressive editing ergonomics with canonical path containment (`safe-path.ts` / `PathJail`) and automatic pre-mutation rollback checkpoints (`CheckpointManager`).

### Native Filesystem & Document Tools

| Tool | Responsibility |
| :--- | :--- |
| `read_file`, `list_dir`, `file_stat`, `file_tree`, `search_files` | Read slices, traverse directories cleanly, inspect metadata, and grep workspaces |
| `write_file`, `patch`, `multi_patch` | Write or patch workspace files with automatic pre-mutation `CheckpointManager` backups (`/rollback`) |
| `archive_ops` | Inspect and manage archive bundles cleanly within workspace bounds |
| `pdf_extract` (`extensions/document-extract`) | Extract structured text from PDF and office documents safely for RAG and Q&A |

### Containment & Rollback Safeguards

- **Canonical boundary checks (`resolveBoundaryPath`)**: Rejects `../` traversal and out-of-root symlinks cleanly.
- **Instant `/rollback` recovery**: Every file write or patch stores a SHA-256 content checkpoint snapshot under `~/.coreblow/checkpoints/` so operators can undo unwanted mutations cleanly via `/rollback` or `/rewind`.

## Database & SQLite Query Tools

CoreBlow provides native SQLite inspection via `sqlite_query` (`COREBLOW_OPENAI_TOOLS`), alongside high-throughput `node:sqlite` (`WAL` mode) storage across Cory `FTS5`, `/goal` contracts, Kanban boards, and RBAC bindings.

### Querying Local SQLite Databases (`sqlite_query`)

Use `sqlite_query` inside workspace coding and debugging workflows to inspect schemas, row counts, and query plans safely without spawning external shell SQLite clients:

- Queries run cleanly inside workspace boundary rules (`PathJail` / `safe-path.ts`).
- `SecretRedactor` scans returned tabular rows automatically so embedded tokens or API keys never leak unredacted into transcripts.

### CoreBlow Internal SQLite WAL Stores

| Store | Purpose | Safeguard |
| :--- | :--- | :--- |
| Cory `CorySearchIndex` | Disposable SQLite WAL + `FTS5` lexical index | Regenerated anytime from Markdown (`coreblow memory index --force`) |
| `rbac.db` (`PersistentRbacStore`) | Persistent RBAC roles & TTL bindings | POSIX `0600` mode, fails closed on corruption |
| `kanban.db` (`kanban-db.ts`) | CoreFlow task boards & `claimLock` CAS | `COREBLOW_KANBAN_DB` worker pinning |

## Related Documentation

- [Agent Workspaces](/user-guide/agent-workspaces)
- [Memory & RAG Architecture](/user-guide/memory-and-rag)
