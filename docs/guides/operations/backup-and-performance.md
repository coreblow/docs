---
title: Backup, Restore, and Performance Tuning
description: Create and verify encrypted-safe coreblow backup archives, relocate SQLite WAL state cleanly, size host resources, and tune KV prompt-cache efficiency.
read_when:
  - Creating verified state backups before upgrades or server migrations
  - Tuning prompt-cache stability, context budgets, concurrency lanes, and RAM usage
  - Preventing disk exhaustion from logs, media caches, or debounced buffers
---

# Backup, Restore, and Performance Tuning

Keeping CoreBlow fast and recoverable depends on disciplined state snapshots around `~/.coreblow` (`COREBLOW_STATE_DIR`) and bounded prompt/lane resource budgets.

## Verified State Backups (`coreblow backup`)

Always capture and verify an archive before binary upgrades, config rewrites, or host moves:

```bash
# Create and verify full state + workspace archive
coreblow backup create --verify

# Exclude large agent workspace repositories when backing up only CoreBlow config/credentials/memory
coreblow backup create --no-include-workspace --verify
```

When restoring onto a new host:
1. Ensure old daemon pollers/Socket Mode bots are stopped so two instances do not consume the same tokens.
2. Restore `~/.coreblow/credentials/` (including WhatsApp `authDir/creds.json` and DM pairing allowlists) with strict `0600`/`0700` permissions.
3. Run `coreblow doctor` and `coreblow channels status --probe`.

## Resource Footprint & Storage Caps

CoreBlow runs comfortably on compact `1–2 vCPU`, `2 GB RAM` hosts for Gateway-only setups with strict internal caps:

| Subsystem | Location / Mechanism | Default Bound |
| --- | --- | --- |
| **Cory Memory & RBAC** | `~/.coreblow/` (`sqlite` WAL + transcripts) | Single-writer SQLite WAL checkpoints |
| **Gateway Disk Logs** | `src/logging/logger.ts` | Automatic log file cap enforcement |
| **Inbound Media** | `src/media/constants.ts` | Images `6 MiB`, Audio `16 MiB`, Video `16 MiB`, Docs `100 MiB` |
| **Inbound Debounce** | `src/auto-reply/inbound-debounce.ts` | `2048` max debounce keys in memory |
| **Thread Bindings** | `src/channels/thread-bindings.ts` | `24h` idle timeout, `100` max bindings per channel |

## High-Impact Performance & Cost Wins

1. **Keep Bootstrap Files Crisp**: Trim `SOUL.md`, `AGENTS.md`, `TOOLS.md`, and `USER.md` (`workspaceBootstrapMaxChars`) so every turn starts lean.
2. **Protect KV Prompt Caches**: Use CoreBlow's 3-Bridge `tool_search` rather than dumping full third-party MCP schemas every turn; inspect cache stability temporarily with `diagnostics.cacheTrace`.
3. **Avoid Subagent Over-Orchestration**: Keep CoreFlow's 3-Tier Auto-Bypass Router active so simple turns (`<= 2` files & `< 50` LOC) stay on `auto_bypass_single_agent` (`Tier 0`).
4. **Compact Long Threads**: Configure automatic 3-stage compaction (`sessions.compact`) rather than carrying multi-megabyte raw transcripts across dozens of turns.

## Related Documentation

- [Upgrading & Rollbacks](/getting-started/upgrading-and-rollbacks)
- [Profiling & Resource Debugging](/guides/observability/profiling-and-resources)
- [Deploy & State Migrations](/guides/migrations/deployment-and-state)
