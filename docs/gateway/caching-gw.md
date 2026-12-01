---
title: Gateway Caching
description: Health snapshot caching, prompt prefix caching, workspace preview bounds, and SQLite WAL persistence in the CoreBlow Gateway.
---

# Gateway Caching

The CoreBlow Gateway caches high-frequency metadata, provider prompt prefixes, and local state snapshots while enforcing strict invalidation and size limits so stale control state never leaks across turns.

## Subsystem Health Snapshot Caching

The WebSocket `health` RPC method and `hello-ok` initial snapshot share an in-memory cache controlled by `HEALTH_REFRESH_INTERVAL_MS`:

- Normal calls return the cached subsystem probe snapshot immediately to keep Control UI polling and CLI `coreblow status` instantaneous.
- Passing `{ "probe": true }` to the `health` RPC method (or running `coreblow status --deep`) bypasses the cache and triggers live channel and provider checks.

## Model & Command Catalog Caching

- `models.list` caches discovered provider catalogs and refreshes automatically when configuration reloads (`config.apply` / `secrets.reload`).
- `commands.list` aggregates built-in surface commands (`tui`, `web`, `gateway`) alongside active skill commands on demand, returning current `{ surface, commands, skills, total }` payloads.

## Memory & Workspace Caching

- **Memory index**: Hybrid BM25 (`FTS5`) and vector embeddings are persisted in SQLite (`WAL` mode) so startup does not re-embed unchanged workspace files.
- **Workspace previews**: `workspace.read` reads files safely on demand up to `64 KB` (`WORKSPACE_PREVIEW_MAX_BYTES`) without holding arbitrary repository files in Gateway memory.
- **Provider prompt caching**: Supported upstream model adapters automatically attach cache-control breakpoints for stable system prompts and tool schemas to reduce input token latency and cost.

## Related Documentation

- [Health Format](/reference/health-format)
- [Gateway Monitoring](/gateway/monitoring)
- [WebSocket API](/api/websocket-api)
