---
title: Search API
description: Hybrid Cory SQLite FTS5 + vector search, workspace file discovery, and session history queries in CoreBlow.
---

# Search API

CoreBlow offers dedicated search surfaces across indexed Cory long-term memory, workspace files (`workspace.files` / `workspace.read`), Gateway logs, and cataloged commands/skills.

## Cory Hybrid Memory Search (`GET /api/cory/search`)

`/api/cory/search` (and alias `/api/corehub/cory/search`) executes combined SQLite `FTS5` lexical matching and dense vector similarity over indexed Markdown memory layers:

```bash
curl -sS -H "Authorization: Bearer $COREBLOW_GATEWAY_TOKEN" \
  "http://127.0.0.1:18789/api/cory/search?q=gateway+authentication&limit=10"
```

Use `coreblow memory search "<query>"` from the CLI to inspect scores and source chunks directly without crafting HTTP requests.

## Workspace File Discovery & Previews (WebSocket RPC)

Interactive clients such as the Web Control UI Workspace Drawer inspect workspace artifacts safely using two `operator.read` WebSocket methods:

- `workspace.files`: Walks the active agent workspace with strict bounds (`WORKSPACE_LIST_MAX_ENTRIES = 120`, `WORKSPACE_LIST_MAX_DEPTH = 2`), skipping `.git`, `node_modules`, `dist`, `.DS_Store`, `.cache`, and symlinks.
- `workspace.read`: Validates canonical containment (`openBoundaryFile`, `resolveBoundaryPath`) and returns file previews capped at `64 KB` (`WORKSPACE_PREVIEW_MAX_BYTES`).

## Catalog & History Search RPCs

- `commands.list`: Searches built-in slash commands and skill invocations (`surface: "tui" | "web" | "gateway"`, `includeSkills?: boolean`).
- `logs.tail`: Paginates and searches Gateway structured logs by severity and cursor.
- `sessions.list` & `chat.history`: Lists active session scopes and retrieves bounded turn history (`128 KB` per-message cap).

## Related Documentation

- [Memory API](/api/memory-api)
- [Chat Interface](/user-guide/web-control-ui)
- [WebSocket API](/api/websocket-api)
