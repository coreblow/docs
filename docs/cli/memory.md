---
title: coreblow memory
description: Search, inspect, and reindex CoreBlow memory files and SQLite FTS5 indexes.
---

# coreblow memory

Search, inspect, and reindex workspace and Cory memory files (`memory-core` default slot plugin). Supports positional or flagged semantic/FTS5 queries, full reindexing, and deep embedding provider probes.

## Usage

```bash
coreblow memory [options] [command]
coreblow memory --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `status` | Show memory search index and provider status (`--deep`, `--json`) |
| `index` | Reindex memory files (`--agent <id>`, `--force`, `--verbose`) |
| `search [query]` | Search memory files (`--query <text>`, `--agent <id>`, `--max-results <n>`, `--min-score <n>`, `--json`) |

## Examples

```bash
# Show index and provider status
coreblow memory status

# Probe embedding provider readiness and emit JSON
coreblow memory status --deep --json

# Force a full reindex for the default agent
coreblow memory index --force

# Search memory using a positional query or flagged query
coreblow memory search "meeting notes"
coreblow memory search --query "deployment" --max-results 20
```

## Related

- [Cory 4-Layer Memory](/user-guide/memory-and-rag)
- [coreblow tui](/cli/tui)
- [coreblow sessions](/cli/sessions)
