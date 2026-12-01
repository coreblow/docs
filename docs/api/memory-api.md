---
title: Memory API
description: Cory built-in hybrid SQLite FTS5 + vector memory endpoints, layered memory inspection, knowledge wiki compilation, and CLI indexing.
---

# Memory API

CoreBlow includes Cory — its native hybrid Markdown + SQLite (`WAL` + `FTS5`) memory engine — exposing both Gateway HTTP endpoints under `/api/cory/*` and `/api/corehub/cory/*` as well as CLI commands via `coreblow memory`.

## Hybrid Search & Layer Inspection Endpoints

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

## CLI Memory Indexing & Search

Operate and verify the SQLite memory index directly from the terminal:

```bash
# Rebuild or update the local memory index
coreblow memory index --force

# Run a hybrid semantic + lexical memory query
coreblow memory search "gateway trusted proxies configuration"
```

## Storage Guarantees

Cory maintains canonical Markdown files alongside SQLite WAL indexes so all memory remains human-readable, auditable, diffable, and exportable without proprietary lock-in.

## Related Documentation

- [Search API](/api/search-api)
- [CoreBlow API Reference](/api-reference)
- [Offline Mode](/offline-mode)
