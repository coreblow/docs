---
title: Database & SQLite Query Tools
description: Native sqlite_query tool, node:sqlite WAL architecture across Cory FTS5, Kanban boards, and RBAC persistence in CoreBlow.
---

# Database & SQLite Query Tools

CoreBlow provides native SQLite inspection via `sqlite_query` (`COREBLOW_OPENAI_TOOLS`), alongside high-throughput `node:sqlite` (`WAL` mode) storage across Cory `FTS5`, `/goal` contracts, Kanban boards, and RBAC bindings.

## Querying Local SQLite Databases (`sqlite_query`)

Use `sqlite_query` inside workspace coding and debugging workflows to inspect schemas, row counts, and query plans safely without spawning external shell SQLite clients:

- Queries run cleanly inside workspace boundary rules (`PathJail` / `safe-path.ts`).
- `SecretRedactor` scans returned tabular rows automatically so embedded tokens or API keys never leak unredacted into transcripts.

## CoreBlow Internal SQLite WAL Stores

| Store | Purpose | Safeguard |
| :--- | :--- | :--- |
| Cory `CorySearchIndex` | Disposable SQLite WAL + `FTS5` lexical index | Regenerated anytime from Markdown (`coreblow memory index --force`) |
| `rbac.db` (`PersistentRbacStore`) | Persistent RBAC roles & TTL bindings | POSIX `0600` mode, fails closed on corruption |
| `kanban.db` (`kanban-db.ts`) | CoreFlow task boards & `claimLock` CAS | `COREBLOW_KANBAN_DB` worker pinning |

## Related Documentation

- [Data Analysis & Extraction Tools](/tools/data-analysis)
- [Cory 4-Layer Memory](/user-guide/memory-and-rag)
- [Role-Based Access Control (RBAC)](/guides/security/authentication-and-rbac)
