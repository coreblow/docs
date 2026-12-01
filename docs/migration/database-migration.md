---
title: Database & Memory Migration
description: Safely move Cory 4-layer memory SQLite databases, session stores, and cron logs without corruption
---

# Database & Memory Migration

CoreBlow stores persistent **Cory 4-layer memory** indexes, vector embeddings, and session transcripts inside local filesystem and SQLite WAL databases under `~/.coreblow/`.

## Safe SQLite WAL Relocation Steps

1. **Quiesce Writers:** Stop the running Gateway (`coreblow gateway stop` or stop container) so SQLite writes commit and WAL (`-wal` / `-shm`) files checkpoint cleanly back into the main `.db` file.
2. **Preserve Sidecar Files If Copying Live:** If you must copy without stopping (not recommended), copy `.db`, `.db-wal`, and `.db-shm` together cleanly or run `coreblow backup create --verify`.
3. **Verify Integrity on Target:**
   ```bash
   coreblow doctor
   coreblow memory status
   ```

> **Multi-Host Warning:** Never mount `~/.coreblow` over NFS/SMB shared by two simultaneously running Gateways—SQLite locking and WAL consistency require a single local-disk writer.

## Related Pages

- [Memory Architecture](/design/memory-architecture) — How Cory 4-layer storage works
- [CLI: memory](/cli/memory) — Inspecting and reindexing Cory memory stores
